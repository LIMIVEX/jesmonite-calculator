import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calculator, Info, FlaskConical, Beaker } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { SiteHeader, FTC_ORANGE } from '@/SiteHeader';
import { SiteFooter } from '@/SiteFooter';

// Constants for calculations
const CONSTANTS = {
  AC100: {
    powderRatio: 2.5,
    liquidRatio: 1,
    density: 1.745, // g/cm³ or kg/L
    densityLbs: 108.9, // lbs/ft³
  },
  AC730: {
    powderRatio: 5,
    liquidRatio: 1,
    density: 1.85, // g/cm³ or kg/L
    densityLbs: 115.5, // lbs/ft³
  },
  CONCRETE: {
    density: 2.4, // g/cm³ or kg/L
    densityLbs: 150, // lbs/ft³
  },
};

interface CalculationResult {
  totalWeight: number;
  powderWeight: number;
  liquidWeight: number;
}

function calculateFromConcrete(
  concreteWeight: number,
  jesmoniteDensity: number,
  concreteDensity: number,
  powderRatio: number,
  liquidRatio: number
): CalculationResult {
  // Calculate Jesmonite weight based on volume equivalence
  const volume = concreteWeight / concreteDensity;
  const totalWeight = volume * jesmoniteDensity;
  const totalParts = powderRatio + liquidRatio;
  const powderWeight = (totalWeight * powderRatio) / totalParts;
  const liquidWeight = (totalWeight * liquidRatio) / totalParts;

  return {
    totalWeight: Math.round(totalWeight * 100) / 100,
    powderWeight: Math.round(powderWeight * 100) / 100,
    liquidWeight: Math.round(liquidWeight * 100) / 100,
  };
}

function calculateFromVolume(
  squareFeet: number,
  inches: number,
  densityLbs: number,
  powderRatio: number,
  liquidRatio: number
): CalculationResult {
  // Convert dimensions to cubic feet
  const thicknessFeet = inches / 12;
  const cubicFeet = squareFeet * thicknessFeet;
  
  // Calculate total weight in lbs
  const totalWeightLbs = cubicFeet * densityLbs;
  
  // Convert to kg (1 lb = 0.453592 kg)
  const totalWeightKg = totalWeightLbs * 0.453592;
  
  const totalParts = powderRatio + liquidRatio;
  const powderWeight = (totalWeightKg * powderRatio) / totalParts;
  const liquidWeight = (totalWeightKg * liquidRatio) / totalParts;

  return {
    totalWeight: Math.round(totalWeightKg * 100) / 100,
    powderWeight: Math.round(powderWeight * 100) / 100,
    liquidWeight: Math.round(liquidWeight * 100) / 100,
  };
}

function calculateFromWaterVolume(
  waterVolume: number,
  jesmoniteDensity: number,
  powderRatio: number,
  liquidRatio: number
): CalculationResult {
  // Water density is 1 g/ml or 1 kg/L
  // Convert ml to liters, then multiply by density (kg/L) to get kg
  const volumeLiters = waterVolume / 1000;
  const totalWeight = volumeLiters * jesmoniteDensity;
  const totalParts = powderRatio + liquidRatio;
  const powderWeight = (totalWeight * powderRatio) / totalParts;
  const liquidWeight = (totalWeight * liquidRatio) / totalParts;

  return {
    totalWeight: Math.round(totalWeight * 100) / 100,
    powderWeight: Math.round(powderWeight * 100) / 100,
    liquidWeight: Math.round(liquidWeight * 100) / 100,
  };
}

interface CalculatorSectionProps {
  title: string;
  description: string;
  powderRatio: number;
  liquidRatio: number;
  density: number;
  densityLbs: number;
  icon: React.ReactNode;
}

function CalculatorSection({
  title,
  description,
  powderRatio,
  liquidRatio,
  density,
  densityLbs,
  icon,
}: CalculatorSectionProps) {
  const [concreteWeight, setConcreteWeight] = useState('');
  const [squareFeet, setSquareFeet] = useState('');
  const [inches, setInches] = useState('');
  const [waterVolume, setWaterVolume] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [calculationType, setCalculationType] = useState<'concrete' | 'volume' | 'water'>('concrete');

  const handleCalculate = () => {
    let calcResult: CalculationResult | null = null;

    if (calculationType === 'concrete' && concreteWeight) {
      calcResult = calculateFromConcrete(
        parseFloat(concreteWeight),
        density,
        CONSTANTS.CONCRETE.density,
        powderRatio,
        liquidRatio
      );
    } else if (calculationType === 'volume' && squareFeet && inches) {
      calcResult = calculateFromVolume(
        parseFloat(squareFeet),
        parseFloat(inches),
        densityLbs,
        powderRatio,
        liquidRatio
      );
    } else if (calculationType === 'water' && waterVolume) {
      calcResult = calculateFromWaterVolume(
        parseFloat(waterVolume),
        density,
        powderRatio,
        liquidRatio
      );
    }

    setResult(calcResult);
  };

  const handleReset = () => {
    setConcreteWeight('');
    setSquareFeet('');
    setInches('');
    setWaterVolume('');
    setResult(null);
  };

  return (
    <Card className="w-full border-border shadow-none">
      <CardHeader className="border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-foreground">{icon}</span>
          <div>
            <CardTitle className="text-2xl tracking-tight">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Calculation Type Selection */}
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'concrete', label: 'Concrete Alternative' },
            { id: 'volume', label: 'Volume (ft² × in)' },
            { id: 'water', label: 'Water Volume' },
          ] as const).map((mode) => {
            const active = calculationType === mode.id;
            return (
              <Button
                key={mode.id}
                variant="outline"
                onClick={() => setCalculationType(mode.id)}
                className="flex-1 min-w-[140px] uppercase tracking-[0.08em] text-xs font-semibold h-11"
                style={
                  active
                    ? { backgroundColor: FTC_ORANGE, color: 'white', borderColor: FTC_ORANGE }
                    : undefined
                }
              >
                {mode.label}
              </Button>
            );
          })}
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {calculationType === 'concrete' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor={`${title}-concrete`}>Concrete Weight</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Enter the weight of concrete you would have used (in kg)</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id={`${title}-concrete`}
                  type="number"
                  placeholder="e.g., 50"
                  value={concreteWeight}
                  onChange={(e) => setConcreteWeight(e.target.value)}
                  className="flex-1"
                />
                <span className="text-muted-foreground w-16">kg</span>
              </div>
            </div>
          )}

          {calculationType === 'volume' && (
            <>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor={`${title}-sqft`}>Area</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Project area in square feet</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    id={`${title}-sqft`}
                    type="number"
                    placeholder="e.g., 10"
                    value={squareFeet}
                    onChange={(e) => setSquareFeet(e.target.value)}
                    className="flex-1"
                  />
                  <span className="text-muted-foreground w-16">ft²</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor={`${title}-inches`}>Thickness</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Thickness in inches</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    id={`${title}-inches`}
                    type="number"
                    placeholder="e.g., 2"
                    value={inches}
                    onChange={(e) => setInches(e.target.value)}
                    className="flex-1"
                  />
                  <span className="text-muted-foreground w-16">in</span>
                </div>
              </div>
            </>
          )}

          {calculationType === 'water' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor={`${title}-water`}>Water Volume</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Fill your mould with water and measure the volume (in ml or grams)</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id={`${title}-water`}
                  type="number"
                  placeholder="e.g., 500"
                  value={waterVolume}
                  onChange={(e) => setWaterVolume(e.target.value)}
                  className="flex-1"
                />
                <span className="text-muted-foreground w-16">ml/g</span>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleCalculate}
            className="flex-1 text-white hover:opacity-90 uppercase tracking-[0.1em] font-semibold h-11"
            style={{ backgroundColor: FTC_ORANGE }}
          >
            <Calculator className="w-4 h-4 mr-2" />
            Calculate
          </Button>
          <Button variant="outline" onClick={handleReset} className="uppercase tracking-[0.1em] font-semibold h-11">
            Reset
          </Button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-muted border border-border p-5 space-y-4">
            <h4 className="font-medium text-xs uppercase tracking-[0.15em] text-foreground">
              Results
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-background border border-border p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">Total Mix</p>
                <p className="text-2xl font-semibold mt-1 text-foreground">{result.totalWeight} kg</p>
                <p className="text-sm text-muted-foreground">
                  {Math.round(result.totalWeight * 2.20462 * 100) / 100} lbs
                </p>
              </div>
              <div className="bg-background border border-border p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">Powder</p>
                <p className="text-2xl font-semibold mt-1 text-foreground">{result.powderWeight} kg</p>
                <p className="text-sm text-muted-foreground">
                  {Math.round(result.powderWeight * 2.20462 * 100) / 100} lbs
                </p>
              </div>
              <div className="bg-background border border-border p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">Liquid</p>
                <p className="text-2xl font-semibold mt-1 text-foreground">{result.liquidWeight} kg</p>
                <p className="text-sm text-muted-foreground">
                  {Math.round(result.liquidWeight * 2.20462 * 100) / 100} lbs
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Mix Ratio: <span className="font-medium text-foreground">{powderRatio}:{liquidRatio}</span> (Powder : Liquid by weight)
            </p>
          </div>
        )}

        {/* Info Card */}
        <div className="bg-muted border border-border p-5 text-sm">
          <p className="font-medium uppercase tracking-[0.15em] text-xs text-foreground mb-3">
            Mixing Instructions
          </p>
          <ul className="list-disc list-outside ml-5 space-y-1.5 text-muted-foreground">
            <li>Always weigh components precisely with a digital scale</li>
            <li>Pour liquid into powder gradually (not the other way around)</li>
            <li>Mix gently for 2–3 minutes to avoid air bubbles</li>
            <li>Working time: 5–8 minutes depending on temperature</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <h1
            className="font-display uppercase leading-[0.92] text-6xl md:text-8xl lg:text-9xl"
            style={{ color: FTC_ORANGE }}
          >
            Jesmonite<br />Calculator
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl leading-relaxed text-base md:text-lg">
            Calculate exact powder and liquid requirements for AC100 Eco-Resin and AC730 Micro-Concrete
            projects. Convert from a concrete reference weight, project volume, or mould water capacity.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
        <Tabs defaultValue="ac100" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 h-12 p-1 bg-muted">
            <TabsTrigger
              value="ac100"
              className="flex items-center gap-2 uppercase tracking-[0.1em] text-xs font-bold h-full data-[state=active]:bg-[#E55B27] data-[state=active]:text-white data-[state=active]:border-[#E55B27]"
            >
              <Beaker className="w-4 h-4" />
              AC100
            </TabsTrigger>
            <TabsTrigger
              value="ac730"
              className="flex items-center gap-2 uppercase tracking-[0.1em] text-xs font-bold h-full data-[state=active]:bg-[#E55B27] data-[state=active]:text-white data-[state=active]:border-[#E55B27]"
            >
              <FlaskConical className="w-4 h-4" />
              AC730
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ac100" className="mt-0">
            <CalculatorSection
              title="AC100 Calculator"
              description="For decorative objects, tableware, tiles, and interior use. Lightweight, fast-setting, and easy to pigment."
              powderRatio={CONSTANTS.AC100.powderRatio}
              liquidRatio={CONSTANTS.AC100.liquidRatio}
              density={CONSTANTS.AC100.density}
              densityLbs={CONSTANTS.AC100.densityLbs}
              icon={<Beaker className="w-6 h-6 text-primary" />}
            />
          </TabsContent>

          <TabsContent value="ac730" className="mt-0">
            <CalculatorSection
              title="AC730 Calculator"
              description="For exterior applications, stone-effect castings, and high-strength projects. Mineral-based with natural stone fillers."
              powderRatio={CONSTANTS.AC730.powderRatio}
              liquidRatio={CONSTANTS.AC730.liquidRatio}
              density={CONSTANTS.AC730.density}
              densityLbs={CONSTANTS.AC730.densityLbs}
              icon={<FlaskConical className="w-6 h-6 text-primary" />}
            />
          </TabsContent>
        </Tabs>

        {/* Reference Table */}
        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: FTC_ORANGE }}>
            Reference
          </p>
          <h2 className="text-4xl md:text-5xl font-display uppercase mb-8">
            Quick Reference Guide
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-t border-b border-foreground">
              <thead>
                <tr className="border-b border-foreground">
                  <th className="text-left py-4 px-3 font-medium uppercase tracking-[0.1em] text-xs">Property</th>
                  <th className="text-left py-4 px-3 font-medium uppercase tracking-[0.1em] text-xs">AC100</th>
                  <th className="text-left py-4 px-3 font-medium uppercase tracking-[0.1em] text-xs">AC730</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-4 px-3 font-medium">Mix Ratio (Powder : Liquid)</td>
                  <td className="py-4 px-3 text-muted-foreground">2.5 : 1</td>
                  <td className="py-4 px-3 text-muted-foreground">5 : 1</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-3 font-medium">Density</td>
                  <td className="py-4 px-3 text-muted-foreground">1,745 kg/m³</td>
                  <td className="py-4 px-3 text-muted-foreground">1,850 kg/m³</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-3 font-medium">Best For</td>
                  <td className="py-4 px-3 text-muted-foreground">Interior decorative objects</td>
                  <td className="py-4 px-3 text-muted-foreground">Exterior, high-strength applications</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-3 font-medium">Compressive Strength</td>
                  <td className="py-4 px-3 text-muted-foreground">25–30 MPa</td>
                  <td className="py-4 px-3 text-muted-foreground">~58 MPa</td>
                </tr>
                <tr>
                  <td className="py-4 px-3 font-medium">Demould Time</td>
                  <td className="py-4 px-3 text-muted-foreground">20–30 minutes</td>
                  <td className="py-4 px-3 text-muted-foreground">2–4 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
