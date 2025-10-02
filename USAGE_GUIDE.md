# Halal Product Scanner - Usage Guide

## Quick Start

1. **Search for a Product**
   - Enter a barcode number (e.g., `3017620422003` for Nutella)
   - OR enter a product name (e.g., "Coca Cola", "Oreo", "Nutella")
   - Press Enter or click the "Scan Product" button

2. **View Results**
   - Results appear in animated cards showing different aspects of the product
   - Scroll through all cards to see comprehensive information

## Understanding Results

### Halal Status Card
- **Green (Halal)**: Safe to consume, no haram ingredients detected
- **Red (Haram)**: Contains prohibited ingredients, avoid consumption
- **Orange (Doubtful/Mashbooh)**: Contains questionable ingredients, verify further
- **Confidence Score**: Percentage showing how certain the analysis is

### Israel Linkage Card
- **Yellow Warning**: Product or brand linked to Israel
- **Green Clear**: No Israel connection found
- Shows data from Wikidata, sanctions lists, and brand databases

### Ingredients Card
- **Haram Ingredients**: Listed in red badges
- **Doubtful Ingredients**: Listed in orange badges
- **Safe Ingredients**: Listed in green badges
- Full ingredients list shown at bottom

### Alternatives Card
- Swipeable carousel showing 6+ similar halal products
- Shows halal-certified alternatives when available
- Navigate using arrow buttons

### Safety Card
- Shows FDA recalls and safety alerts
- **Red Alert**: Active recalls found
- **Green Safe**: No recalls detected

### API Status Card
- Shows which of the 20 APIs returned data
- Green checkmark = Data received
- Gray X = No data or unavailable

## Example Products to Test

### Halal Products
- `3017620422003` - Nutella (check for doubtful ingredients)
- `5000159407236` - Cadbury Dairy Milk (UK)
- `8901063010925` - Haldiram's products (India)

### Products to Check
- `0012000161551` - Coca Cola
- `0044000034184` - Oreos
- `0028400047142` - Pepsi

### Product Names
- "Halal Chicken"
- "Haribo Gummy Bears" (check for gelatin)
- "Milka Chocolate"

## Language Switching

Click the Globe icon in the top-right to cycle through:
1. English
2. Urdu (اردو)
3. Arabic (العربية)

All interface text updates immediately.

## Dark Mode

Click the Sun/Moon icon to toggle between:
- Light mode (default)
- Dark mode

Theme persists across page refreshes.

## Mobile Usage

The app is fully responsive:
- **Mobile**: Single column layout, easy thumb navigation
- **Tablet**: Two column grid layout
- **Desktop**: Three column grid layout

Swipe gestures work for the alternatives carousel on touch devices.

## Understanding API Data Sources

### Primary Sources
1. **Product Data**: OpenFoodFacts (crowd-sourced, global)
2. **Ingredients**: Multiple databases cross-referenced
3. **Safety**: FDA enforcement database (US products)
4. **Country Info**: REST Countries (official data)
5. **Company Info**: Wikipedia + Wikidata (verified)

### Data Accuracy
- Halal status: 85-95% confidence based on ingredient analysis
- Israel linkage: Multiple independent sources
- Safety recalls: Official FDA database (US)
- Product info: Community-verified data

## Tips for Best Results

### For Barcode Search
- Use complete barcode (8-13 digits)
- Ensure barcode is correct (check product packaging)
- Try multiple barcodes if product has regional variants

### For Name Search
- Use specific brand names (e.g., "Nutella" not "chocolate spread")
- Include brand + product (e.g., "Coca Cola Classic")
- Try variations if first search yields no results

### Interpreting Results
- Always read the full ingredients list
- Check certification status if shown
- Consider country of origin
- Look for halal certification logos on physical packaging
- When in doubt, verify with local halal authority

## Common Questions

### Why no results found?
- Product might not be in OpenFoodFacts database
- Barcode might be incorrect or regional variant
- Product might be very new (not yet added to databases)
- Try searching by product name instead

### Why "Doubtful" status?
- Product contains ingredients that may be from haram sources
- Natural/artificial flavors (source unknown)
- Emulsifiers (can be plant or animal-based)
- Consult with local halal authority for clarification

### Is the Israel linkage accurate?
- Based on multiple independent sources
- Includes Wikidata company ownership
- Cross-referenced with boycott databases
- Shows both direct and parent company links

### Can I trust the halal verdict?
- Analysis is based on ingredient matching
- Always verify with official halal certification
- Consider consulting local Islamic authority
- Use tool as initial screening, not final verdict

## Data Privacy

- No user data is collected
- All searches are anonymous
- No cookies or tracking
- API calls made directly from your browser
- No data is stored on servers

## Reporting Issues

If you find:
- Incorrect halal status
- Missing product information
- Wrong Israel linkage
- Any bugs or errors

Please contribute to:
1. OpenFoodFacts: Add/correct product data
2. Wikidata: Update company information
3. Contact support: support@halalscanner.com

## Keyboard Shortcuts

- `Enter`: Submit search
- `Esc`: Clear search field
- Arrow keys: Navigate alternative products

## Browser Compatibility

Tested and working on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

For faster results:
- Use barcode search (more direct)
- Stable internet connection recommended
- Close other browser tabs if slow
- Try incognito mode if caching issues

## Contributing

Help improve the database:
1. Add products to OpenFoodFacts mobile app
2. Update company info on Wikidata
3. Report inaccuracies
4. Share with your community

## Support the Project

This tool is free and will always be free. If you find it useful:
- Share with friends and family
- Add products to OpenFoodFacts
- Report bugs and issues
- Give feedback for improvements

---

May this tool help you maintain a halal lifestyle easily! 🌙
