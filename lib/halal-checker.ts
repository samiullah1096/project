export const HARAM_INGREDIENTS = [
  'pork', 'bacon', 'ham', 'lard', 'gelatin', 'gelatine', 'pepsin',
  'alcohol', 'ethanol', 'wine', 'beer', 'vodka', 'rum', 'whiskey',
  'vanilla extract', 'enzyme', 'rennet', 'lipase', 'lactase',
  'carmine', 'cochineal', 'e120', 'mono and diglycerides', 'e471',
  'glycerin', 'glycerol', 'magnesium stearate', 'l-cysteine', 'e920',
  'whey', 'lactose', 'casein', 'blood', 'plasma'
];

export const DOUBTFUL_INGREDIENTS = [
  'natural flavors', 'natural flavoring', 'artificial flavors',
  'emulsifier', 'stabilizer', 'lecithin', 'mono-diglycerides',
  'diglycerides', 'shortening', 'enzymes', 'cultures',
  'yeast extract', 'hydrolyzed protein', 'modified starch'
];

export const HALAL_CERTIFICATIONS = [
  'halal', 'halaal', 'حلال', 'muslim', 'islamic',
  'zabihah', 'dhabiha', 'hand slaughtered'
];

export const ISRAEL_LINKED_BRANDS = [
  'coca-cola', 'pepsi', 'nestle', 'mcdonalds', "mcdonald's",
  'starbucks', 'intel', 'hp', 'disney', 'johnson',
  'ahava', 'sodastream', 'sabra', 'osem', 'strauss'
];

export const ISRAEL_LINKED_COUNTRIES = [
  'israel', 'palestine', 'occupied palestinian territory'
];

export type HalalStatus = 'halal' | 'haram' | 'doubtful' | 'mustahab' | 'makruh';

export interface HalalCheckResult {
  status: HalalStatus;
  confidence: number;
  reasons: string[];
  halalCertified: boolean;
  linkedToIsrael: boolean;
  ingredientAnalysis: {
    haram: string[];
    doubtful: string[];
    safe: string[];
  };
}

export class HalalChecker {
  static checkIngredients(ingredients: string[]): HalalCheckResult {
    const ingredientAnalysis = {
      haram: [] as string[],
      doubtful: [] as string[],
      safe: [] as string[]
    };

    const reasons: string[] = [];
    let status: HalalStatus = 'halal';
    let confidence = 100;

    const ingredientsLower = ingredients.map(i => i.toLowerCase());

    ingredientsLower.forEach(ingredient => {
      const haramMatch = HARAM_INGREDIENTS.find(h =>
        ingredient.includes(h) || h.includes(ingredient)
      );

      if (haramMatch) {
        ingredientAnalysis.haram.push(ingredient);
        reasons.push(`Contains haram ingredient: ${ingredient}`);
        status = 'haram';
        confidence = 95;
        return;
      }

      const doubtfulMatch = DOUBTFUL_INGREDIENTS.find(d =>
        ingredient.includes(d) || d.includes(ingredient)
      );

      if (doubtfulMatch) {
        ingredientAnalysis.doubtful.push(ingredient);
        reasons.push(`Contains doubtful ingredient: ${ingredient}`);
        if (status !== 'haram') {
          status = 'doubtful';
          confidence = 50;
        }
        return;
      }

      ingredientAnalysis.safe.push(ingredient);
    });

    if (ingredientAnalysis.haram.length === 0 && ingredientAnalysis.doubtful.length === 0) {
      reasons.push('No haram or doubtful ingredients detected');
      confidence = 85;
    }

    return {
      status,
      confidence,
      reasons,
      halalCertified: false,
      linkedToIsrael: false,
      ingredientAnalysis
    };
  }

  static checkCertifications(labels: string): boolean {
    const labelsLower = labels.toLowerCase();
    return HALAL_CERTIFICATIONS.some(cert => labelsLower.includes(cert));
  }

  static checkIsraelLink(brandName: string, countries: string): boolean {
    const brandLower = brandName.toLowerCase();
    const countriesLower = countries.toLowerCase();

    const brandLinked = ISRAEL_LINKED_BRANDS.some(brand =>
      brandLower.includes(brand) || brand.includes(brandLower)
    );

    const countryLinked = ISRAEL_LINKED_COUNTRIES.some(country =>
      countriesLower.includes(country)
    );

    return brandLinked || countryLinked;
  }

  static analyzeProduct(product: any): HalalCheckResult {
    let ingredients: string[] = [];

    if (product.ingredients_text) {
      ingredients = product.ingredients_text
        .split(/[,،;]/)
        .map((i: string) => i.trim())
        .filter((i: string) => i.length > 0);
    } else if (product.ingredients) {
      ingredients = product.ingredients.map((i: any) => i.text || i.id || '');
    }

    const result = this.checkIngredients(ingredients);

    if (product.labels) {
      result.halalCertified = this.checkCertifications(product.labels);
      if (result.halalCertified) {
        result.status = 'halal';
        result.confidence = 100;
        result.reasons.unshift('Product has Halal certification');
      }
    }

    if (product.brands && product.countries_tags) {
      result.linkedToIsrael = this.checkIsraelLink(
        product.brands,
        product.countries_tags.join(' ')
      );

      if (result.linkedToIsrael) {
        result.reasons.push('⚠️ Brand or product linked to Israel - Consider boycott');
      }
    }

    return result;
  }

  static getStatusColor(status: HalalStatus): string {
    switch (status) {
      case 'halal': return 'text-green-600 dark:text-green-400';
      case 'haram': return 'text-red-600 dark:text-red-400';
      case 'doubtful': return 'text-orange-600 dark:text-orange-400';
      case 'mustahab': return 'text-blue-600 dark:text-blue-400';
      case 'makruh': return 'text-yellow-600 dark:text-yellow-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  }

  static getStatusBgColor(status: HalalStatus): string {
    switch (status) {
      case 'halal': return 'bg-green-100 dark:bg-green-900/30';
      case 'haram': return 'bg-red-100 dark:bg-red-900/30';
      case 'doubtful': return 'bg-orange-100 dark:bg-orange-900/30';
      case 'mustahab': return 'bg-blue-100 dark:bg-blue-900/30';
      case 'makruh': return 'bg-yellow-100 dark:bg-yellow-900/30';
      default: return 'bg-gray-100 dark:bg-gray-900/30';
    }
  }

  static getStatusBorderColor(status: HalalStatus): string {
    switch (status) {
      case 'halal': return 'border-green-500';
      case 'haram': return 'border-red-500';
      case 'doubtful': return 'border-orange-500';
      case 'mustahab': return 'border-blue-500';
      case 'makruh': return 'border-yellow-500';
      default: return 'border-gray-500';
    }
  }
}
