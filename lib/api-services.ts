export interface ProductData {
  barcode?: string;
  name?: string;
  brands?: string;
  categories?: string;
  ingredients?: string[];
  ingredientsText?: string;
  countries?: string;
  labels?: string;
  image?: string;
  nutritionGrades?: string;
}

export interface CountryData {
  name: string;
  capital?: string;
  population?: number;
  region?: string;
  flag?: string;
  isIsrael?: boolean;
}

export interface CompanyData {
  name: string;
  headquarters?: string;
  parentCompany?: string;
  description?: string;
  linkedToIsrael?: boolean;
}

export interface AlternativeProduct {
  name: string;
  brand?: string;
  barcode?: string;
  image?: string;
  halalStatus?: string;
}

export class ProductAPIs {
  static async fetchOpenFoodFacts(barcode: string): Promise<any> {
    try {
      const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`);
      const data = await response.json();
      return data.status === 1 ? data.product : null;
    } catch (error) {
      console.error('OpenFoodFacts error:', error);
      return null;
    }
  }

  static async fetchFoodRepo(barcode: string): Promise<any> {
    try {
      const response = await fetch(`https://www.foodrepo.org/api/v3/products/${barcode}`, {
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('FoodRepo error:', error);
      return null;
    }
  }

  static async fetchOpenProductData(barcode: string): Promise<any> {
    try {
      const response = await fetch(`https://product-open-data.com/api/v1/barcode/${barcode}`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('OpenProductData error:', error);
      return null;
    }
  }

  static async searchOpenFoodFactsByName(query: string): Promise<any[]> {
    try {
      const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`);
      const data = await response.json();
      return data.products || [];
    } catch (error) {
      console.error('OpenFoodFacts search error:', error);
      return [];
    }
  }

  static async fetchOpenFoodFactsCategory(category: string): Promise<any[]> {
    try {
      const response = await fetch(`https://world.openfoodfacts.org/category/${encodeURIComponent(category)}.json`);
      const data = await response.json();
      return data.products || [];
    } catch (error) {
      console.error('Category search error:', error);
      return [];
    }
  }
}

export class CountryAPIs {
  static async fetchRESTCountries(): Promise<any[]> {
    try {
      const response = await fetch('https://restcountries.com/v3.1/all');
      return await response.json();
    } catch (error) {
      console.error('RESTCountries error:', error);
      return [];
    }
  }

  static async fetchRESTCountryByName(name: string): Promise<any> {
    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`);
      const data = await response.json();
      return data[0] || null;
    } catch (error) {
      console.error('RESTCountry search error:', error);
      return null;
    }
  }

  static async fetchGeoNames(country?: string): Promise<any> {
    try {
      const url = country
        ? `http://api.geonames.org/searchJSON?q=${encodeURIComponent(country)}&maxRows=1&username=demo`
        : 'http://api.geonames.org/countryInfoJSON?username=demo';
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      console.error('GeoNames error:', error);
      return null;
    }
  }

  static async fetchWorldBankData(countryCode?: string): Promise<any> {
    try {
      const url = countryCode
        ? `https://api.worldbank.org/v2/country/${countryCode}/indicator/SP.POP.TOTL?format=json&per_page=1&date=2022`
        : 'https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=50&date=2022';
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      console.error('WorldBank error:', error);
      return null;
    }
  }
}

export class CompanyAPIs {
  static async fetchWikidataSPARQL(query: string): Promise<any> {
    try {
      const response = await fetch('https://query.wikidata.org/sparql', {
        method: 'POST',
        headers: {
          'Accept': 'application/sparql-results+json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `query=${encodeURIComponent(query)}`
      });
      return await response.json();
    } catch (error) {
      console.error('Wikidata SPARQL error:', error);
      return null;
    }
  }

  static async fetchWikipediaSummary(title: string): Promise<any> {
    try {
      const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('Wikipedia error:', error);
      return null;
    }
  }

  static async fetchDBpediaSPARQL(query: string): Promise<any> {
    try {
      const response = await fetch('https://dbpedia.org/sparql', {
        method: 'POST',
        headers: {
          'Accept': 'application/sparql-results+json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `query=${encodeURIComponent(query)}`
      });
      return await response.json();
    } catch (error) {
      console.error('DBpedia SPARQL error:', error);
      return null;
    }
  }

  static async checkIsraelLinkageWikidata(brandName: string): Promise<any> {
    const query = `
      SELECT DISTINCT ?company ?companyLabel ?countryLabel ?parentLabel WHERE {
        ?company rdfs:label "${brandName}"@en.
        OPTIONAL { ?company wdt:P17 ?country. }
        OPTIONAL { ?company wdt:P749 ?parent. }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 10
    `;
    return await this.fetchWikidataSPARQL(query);
  }

  static async fetchHalalCertificationBodies(): Promise<any> {
    const query = `
      SELECT DISTINCT ?org ?orgLabel ?countryLabel WHERE {
        ?org wdt:P31 wd:Q43229.
        ?org wdt:P17 ?country.
        ?org rdfs:label ?label.
        FILTER(CONTAINS(LCASE(?label), "halal") || CONTAINS(LCASE(?label), "islamic"))
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 20
    `;
    return await this.fetchWikidataSPARQL(query);
  }
}

export class BoycottAPIs {
  static async fetchOpenSanctions(query: string): Promise<any> {
    try {
      const response = await fetch(`https://api.opensanctions.org/search/default?q=${encodeURIComponent(query)}`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('OpenSanctions error:', error);
      return null;
    }
  }
}

export class SafetyAPIs {
  static async fetchFDAEnforcement(query?: string): Promise<any> {
    try {
      const searchQuery = query
        ? `search=${encodeURIComponent(query)}&limit=10`
        : 'limit=10';
      const response = await fetch(`https://api.fda.gov/food/enforcement.json?${searchQuery}`);
      return await response.json();
    } catch (error) {
      console.error('FDA Enforcement error:', error);
      return null;
    }
  }

  static async fetchOpenFDA(endpoint: string, query?: string): Promise<any> {
    try {
      const searchQuery = query ? `search=${encodeURIComponent(query)}&limit=10` : 'limit=10';
      const response = await fetch(`https://api.fda.gov/${endpoint}.json?${searchQuery}`);
      return await response.json();
    } catch (error) {
      console.error('OpenFDA error:', error);
      return null;
    }
  }
}

export class AlternativeAPIs {
  static async fetchUSDAFoods(query: string): Promise<any> {
    try {
      const response = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=DEMO_KEY&query=${encodeURIComponent(query)}&pageSize=10`);
      return await response.json();
    } catch (error) {
      console.error('USDA error:', error);
      return null;
    }
  }

  static async fetchFAOSTAT(): Promise<any> {
    try {
      const response = await fetch('https://fenixservices.fao.org/faostat/api/v1/en/definitions/domain');
      return await response.json();
    } catch (error) {
      console.error('FAOSTAT error:', error);
      return null;
    }
  }
}
