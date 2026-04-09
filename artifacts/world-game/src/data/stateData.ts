export interface StateData {
  energy: number;
  emissions: number;
  gdp: number;
  revolution: string;
  revImpact: { vital: "energy" | "food" | "water"; amount: number };
}

export const US_STATE_DATA: Record<string, StateData> = {
  "Alabama":        { energy: 10, emissions: 16.2, gdp: 50, revolution: "TENNESSEE VALLEY SOLAR NET",    revImpact: { vital: "energy", amount: 2.0 } },
  "Alaska":         { energy: 30, emissions: 35.8, gdp: 74, revolution: "ARCTIC WIND FRONTIER",          revImpact: { vital: "energy", amount: 2.6 } },
  "Arizona":        { energy: 28, emissions: 11.4, gdp: 55, revolution: "SONORAN SOLAR MEGAPLEX",        revImpact: { vital: "energy", amount: 3.8 } },
  "Arkansas":       { energy: 14, emissions: 15.2, gdp: 48, revolution: "OZARK WIND CORRIDOR",           revImpact: { vital: "energy", amount: 1.6 } },
  "California":     { energy: 60, emissions: 6.2,  gdp: 82, revolution: "SOLAR VALLEY MEGA-FARM",        revImpact: { vital: "energy", amount: 3.5 } },
  "Colorado":       { energy: 36, emissions: 12.8, gdp: 70, revolution: "ROCKY MTN WIND CORRIDOR",       revImpact: { vital: "energy", amount: 2.4 } },
  "Connecticut":    { energy: 32, emissions: 8.4,  gdp: 78, revolution: "LONG ISLAND SOUND OFFSHORE",    revImpact: { vital: "energy", amount: 1.4 } },
  "Delaware":       { energy: 12, emissions: 9.8,  gdp: 70, revolution: "DELMARVA SOLAR GRID",           revImpact: { vital: "energy", amount: 1.0 } },
  "Florida":        { energy: 22, emissions: 9.8,  gdp: 60, revolution: "SUNSHINE SOLAR BLANKET",        revImpact: { vital: "energy", amount: 2.5 } },
  "Georgia":        { energy: 13, emissions: 11.2, gdp: 58, revolution: "SAVANNAH SOLAR CORRIDOR",       revImpact: { vital: "energy", amount: 2.2 } },
  "Hawaii":         { energy: 35, emissions: 8.2,  gdp: 60, revolution: "PACIFIC GEOTHERMAL NET",        revImpact: { vital: "energy", amount: 2.0 } },
  "Idaho":          { energy: 75, emissions: 10.8, gdp: 52, revolution: "SNAKE RIVER HYDRO PLUS",        revImpact: { vital: "water",  amount: 1.6 } },
  "Illinois":       { energy: 14, emissions: 11.8, gdp: 68, revolution: "LAKE MICHIGAN OFFSHORE",        revImpact: { vital: "energy", amount: 2.0 } },
  "Indiana":        { energy:  8, emissions: 18.4, gdp: 58, revolution: "INDIANA DUNES WIND GRID",       revImpact: { vital: "energy", amount: 1.8 } },
  "Iowa":           { energy: 58, emissions: 17.2, gdp: 58, revolution: "CORN BELT WIND GRID",           revImpact: { vital: "food",   amount: 1.5 } },
  "Kansas":         { energy: 42, emissions: 19.4, gdp: 58, revolution: "GREAT PLAINS SOLAR BELT",       revImpact: { vital: "food",   amount: 1.8 } },
  "Kentucky":       { energy:  8, emissions: 20.8, gdp: 52, revolution: "APPALACHIAN HIGHLANDS WIND",    revImpact: { vital: "energy", amount: 2.0 } },
  "Louisiana":      { energy:  8, emissions: 22.4, gdp: 58, revolution: "GULF COAST OFFSHORE WIND",      revImpact: { vital: "energy", amount: 2.8 } },
  "Maine":          { energy: 72, emissions: 8.2,  gdp: 52, revolution: "DOWNEAST TIDAL TURBINES",       revImpact: { vital: "energy", amount: 1.8 } },
  "Maryland":       { energy: 20, emissions: 9.6,  gdp: 72, revolution: "CHESAPEAKE SOLAR NET",          revImpact: { vital: "energy", amount: 1.5 } },
  "Massachusetts":  { energy: 34, emissions: 7.8,  gdp: 80, revolution: "CAPE WIND REVIVAL",             revImpact: { vital: "energy", amount: 2.2 } },
  "Michigan":       { energy: 12, emissions: 13.0, gdp: 56, revolution: "GREAT LAKES CLEAN FLEET",       revImpact: { vital: "water",  amount: 1.5 } },
  "Minnesota":      { energy: 26, emissions: 16.0, gdp: 66, revolution: "PRAIRIE WIND EXPANSION",        revImpact: { vital: "energy", amount: 1.8 } },
  "Mississippi":    { energy:  8, emissions: 15.4, gdp: 44, revolution: "DELTA SOLAR COOPERATIVE",       revImpact: { vital: "food",   amount: 1.4 } },
  "Missouri":       { energy: 14, emissions: 16.2, gdp: 58, revolution: "OZARK PLATEAU WIND FARM",       revImpact: { vital: "energy", amount: 1.8 } },
  "Montana":        { energy: 42, emissions: 18.4, gdp: 52, revolution: "GREAT PLAINS WIND FARM",        revImpact: { vital: "energy", amount: 2.2 } },
  "Nebraska":       { energy: 22, emissions: 21.0, gdp: 60, revolution: "PLATTE VALLEY WIND NET",        revImpact: { vital: "food",   amount: 1.4 } },
  "Nevada":         { energy: 35, emissions: 10.2, gdp: 58, revolution: "MOJAVE SOLAR CORRIDOR",         revImpact: { vital: "energy", amount: 3.0 } },
  "New Hampshire":  { energy: 32, emissions: 8.5,  gdp: 72, revolution: "WHITE MTN WIND FARM",           revImpact: { vital: "energy", amount: 1.2 } },
  "New Jersey":     { energy: 22, emissions: 8.8,  gdp: 75, revolution: "NJ OFFSHORE WIND ARRAY",        revImpact: { vital: "energy", amount: 2.4 } },
  "New Mexico":     { energy: 32, emissions: 16.4, gdp: 49, revolution: "HIGH DESERT SOLAR FARM",        revImpact: { vital: "energy", amount: 2.6 } },
  "New York":       { energy: 38, emissions: 7.8,  gdp: 80, revolution: "ATLANTIC OFFSHORE WIND",        revImpact: { vital: "energy", amount: 2.8 } },
  "North Carolina": { energy: 18, emissions: 10.4, gdp: 60, revolution: "OUTER BANKS OFFSHORE WIND",     revImpact: { vital: "energy", amount: 2.5 } },
  "North Dakota":   { energy: 25, emissions: 49.0, gdp: 64, revolution: "BAKKEN TRANSITION HUB",         revImpact: { vital: "energy", amount: 3.2 } },
  "Ohio":           { energy:  8, emissions: 14.2, gdp: 58, revolution: "GREAT LAKES TRANSITION",        revImpact: { vital: "water",  amount: 1.2 } },
  "Oklahoma":       { energy: 38, emissions: 18.0, gdp: 58, revolution: "PANHANDLE WIND SUPER-GRID",     revImpact: { vital: "energy", amount: 2.6 } },
  "Oregon":         { energy: 71, emissions: 9.0,  gdp: 62, revolution: "COLUMBIA RIVER POWER",          revImpact: { vital: "water",  amount: 1.8 } },
  "Pennsylvania":   { energy: 11, emissions: 13.5, gdp: 65, revolution: "APPALACHIAN TRANSITION",        revImpact: { vital: "energy", amount: 1.6 } },
  "Rhode Island":   { energy: 26, emissions: 7.4,  gdp: 66, revolution: "BLOCK ISLAND WIND EXPANSION",   revImpact: { vital: "energy", amount: 1.0 } },
  "South Carolina": { energy: 12, emissions: 12.2, gdp: 54, revolution: "MIDLANDS SOLAR CORRIDOR",       revImpact: { vital: "energy", amount: 1.8 } },
  "South Dakota":   { energy: 75, emissions: 14.2, gdp: 58, revolution: "OGLALA WIND COOPERATIVE",       revImpact: { vital: "energy", amount: 2.0 } },
  "Tennessee":      { energy: 18, emissions: 13.8, gdp: 58, revolution: "APPALACHIAN TRAIL SOLAR NET",   revImpact: { vital: "energy", amount: 1.8 } },
  "Texas":          { energy: 26, emissions: 14.8, gdp: 65, revolution: "PERMIAN WIND SUPER-GRID",       revImpact: { vital: "energy", amount: 4.2 } },
  "Utah":           { energy: 20, emissions: 13.6, gdp: 60, revolution: "BONNEVILLE SOLAR ARRAY",        revImpact: { vital: "energy", amount: 2.8 } },
  "Vermont":        { energy: 67, emissions: 7.4,  gdp: 58, revolution: "GREEN MTN COMMUNITY NET",       revImpact: { vital: "energy", amount: 1.5 } },
  "Virginia":       { energy: 18, emissions: 11.8, gdp: 68, revolution: "CHESAPEAKE OFFSHORE WIND",      revImpact: { vital: "energy", amount: 2.4 } },
  "Washington":     { energy: 78, emissions: 8.6,  gdp: 73, revolution: "CASCADE HYDRO GRID",            revImpact: { vital: "water",  amount: 2.0 } },
  "West Virginia":  { energy: 10, emissions: 35.6, gdp: 48, revolution: "APPALACHIAN JUST TRANSITION",   revImpact: { vital: "energy", amount: 3.0 } },
  "Wisconsin":      { energy: 14, emissions: 13.4, gdp: 60, revolution: "LAKE SUPERIOR OFFSHORE WIND",   revImpact: { vital: "energy", amount: 1.6 } },
  "Wyoming":        { energy: 15, emissions: 45.0, gdp: 65, revolution: "WIND ENERGY GIANT LEAP",        revImpact: { vital: "energy", amount: 5.0 } },
};

export function stateEnergyColor(pct: number, selected = false): string {
  if (selected) return "hsl(60, 100%, 55%)";
  if (pct >= 60) return "hsl(142, 65%, 22%)";
  if (pct >= 40) return "hsl(88, 55%, 20%)";
  if (pct >= 25) return "hsl(38, 75%, 22%)";
  return "hsl(0, 65%, 22%)";
}

export function stateHoverColor(pct: number): string {
  if (pct >= 60) return "hsl(142, 90%, 55%)";
  if (pct >= 40) return "hsl(88, 90%, 55%)";
  if (pct >= 25) return "hsl(38, 95%, 60%)";
  return "hsl(0, 80%, 55%)";
}
