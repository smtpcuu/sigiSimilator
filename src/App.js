import React, { useState, useEffect } from 'react';
import { Scale, Users, BookOpen, Gavel, ArrowRight, TrendingUp, Info, Check, AlertTriangle } from 'lucide-react';

// --- Components ---

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

const Tooltip = ({ text }) => (
  <div className="group relative flex items-center ml-2 cursor-help z-50">
    <Info size={14} className="text-slate-400 hover:text-blue-600 transition-colors" />
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 bg-slate-800 text-white text-xs rounded py-2 px-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center shadow-xl">
      {text}
    </div>
  </div>
);

// --- Main Application ---

export default function SIGISimulator() {
  const [baseScore, setBaseScore] = useState(55);
  const [currentScore, setCurrentScore] = useState(55);
  const [gdpGain, setGdpGain] = useState(0);
  const [activeTab, setActiveTab] = useState("family");

  const [dimensions, setDimensions] = useState({
    family: {
      title: "Discrimination in the Family",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
      indicators: [
        {
          id: "child_marriage",
          title: "Child Marriage",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.0, attitude: 3.0, practice: 4.0 },
          description: "Early marriage reduces human capital accumulation for girls."
        },
        {
          id: "household",
          title: "Household Responsibilities",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 1.0, attitude: 4.0, practice: 3.0 },
          description: "Unequal care burden limits female labor force participation."
        },
        {
          id: "inheritance",
          title: "Inheritance Rights",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 3.0, attitude: 2.0, practice: 3.0 },
          description: "Asset ownership is key for collateral and entrepreneurship."
        }
      ]
    },

    physical: {
      title: "Restricted Physical Integrity",
      icon: Scale,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      indicators: [
        {
          id: "vaw",
          title: "Violence Against Women",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.5, attitude: 3.5, practice: 4.0 },
          description: "Domestic violence laws exist, but enforcement (practice) lags."
        },
        {
          id: "repro_autonomy",
          title: "Reproductive Autonomy",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 3.0, attitude: 3.0, practice: 3.0 },
          description: "Legal access to family planning vs. actual agency."
        }
      ]
    },

    resources: {
      title: "Access to Resources",
      icon: BookOpen,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
      indicators: [
        {
          id: "land",
          title: "Secure Access to Land",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 3.0, attitude: 2.0, practice: 3.0 },
          description: "Women's ability to own and manage land assets."
        },
        {
          id: "financial",
          title: "Financial Services",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.0, attitude: 2.0, practice: 3.0 },
          description: "Barriers to opening bank accounts or obtaining credit."
        },
        {
          id: "workplace",
          title: "Workplace Rights",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.5, attitude: 2.5, practice: 3.0 },
          description: "Pay gaps and professional segregation."
        }
      ]
    },

    civil: {
      title: "Restricted Civil Liberties",
      icon: Gavel,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      indicators: [
        {
          id: "political",
          title: "Political Voice",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.0, attitude: 2.0, practice: 2.0 },
          description: "Representation in parliament and public office."
        },
        {
          id: "justice",
          title: "Access to Justice",
          reformState: { law: false, attitude: false, practice: false },
          weights: { law: 2.5, attitude: 2.5, practice: 3.0 },
          description: "Women's testimony carries equal weight in court."
        }
      ]
    }
  });

  // --- Logic ---
  useEffect(() => {
    let totalScoreReduction = 0;
    let synergyBonus = 0;

    Object.values(dimensions).forEach(dim => {
      dim.indicators.forEach(ind => {
        const { law, attitude, practice } = ind.reformState;
        const w = ind.weights;

        if (law) totalScoreReduction += w.law;
        if (attitude) totalScoreReduction += w.attitude;
        if (practice) totalScoreReduction += w.practice;

        if (law && attitude && practice) synergyBonus += 0.8;
        else if (law || attitude || practice) synergyBonus += 0.1;
      });
    });

    setCurrentScore(Math.max(0, baseScore - totalScoreReduction));
    setGdpGain(synergyBonus);
  }, [dimensions, baseScore]);

  const toggleReform = (dimKey, indIndex, layer) => {
    const newDims = { ...dimensions };
    newDims[dimKey].indicators[indIndex].reformState[layer] =
      !newDims[dimKey].indicators[indIndex].reformState[layer];
    setDimensions(newDims);
  };

  const getScoreColor = (score) => {
    if (score < 20) return "text-emerald-600";
    if (score < 35) return "text-blue-600";
    if (score < 50) return "text-orange-500";
    return "text-red-600";
  };

  const ActiveIcon = dimensions[activeTab].icon;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      
      {/* HEADER */}
      <header className="mb-8 max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">S</div>
          <h1 className="text-2xl font-bold">SIGI Policy Simulator</h1>
        </div>
        <p className="text-slate-600 max-w-3xl">
          Economic theory suggests laws alone are insufficient. Toggle reforms to simulate impacts.
        </p>
      </header>

      {/* LAYOUT */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT NAVIGATION */}
        <div className="lg:col-span-3 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 px-2">Dimensions</h3>

          {Object.entries(dimensions).map(([key, d]) => {
            const Icon = d.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center transition-all ${
                  activeTab === key
                    ? "bg-white shadow-md border-l-4 border-blue-600"
                    : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                <div className={`p-2 rounded-md mr-3 ${
                  activeTab === key ? `${d.bgColor} ${d.color}` : "bg-slate-200 text-slate-500"
                }`}>
                  <Icon size={18} />
                </div>
                <span className={`font-medium text-sm ${activeTab === key ? "text-slate-900" : ""}`}>
                  {d.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* MIDDLE — INDICATORS */}
        <div className="lg:col-span-6 space-y-4">
          <Card className="border-t-4 border-blue-600">
            <CardHeader>
              <div className="flex items-center">
                <ActiveIcon className={`mr-2 ${dimensions[activeTab].color}`} />
                <h2 className="font-bold">{dimensions[activeTab].title}</h2>
              </div>
              <span className="text-xs font-mono text-slate-400">Dimension View</span>
            </CardHeader>

            <CardContent className="bg-slate-50/50 space-y-6">

              {dimensions[activeTab].indicators.map((indicator, indIndex) => (
                <div key={indicator.id} className="bg-white p-5 border rounded-lg shadow-sm">

                  {/* Header */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg flex items-center">
                        {indicator.title}
                        <Tooltip text={indicator.description} />
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{indicator.description}</p>
                    </div>

                    {(indicator.reformState.law && indicator.reformState.attitude && indicator.reformState.practice) && (
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                        <Check size={12} className="mr-1" /> Reform Complete
                      </span>
                    )}
                  </div>

                  {/* 3 TOGGLES */}
                  <div className="grid grid-cols-3 gap-2 mt-4">

                    {/* LAW */}
                    <button
                      onClick={() => toggleReform(activeTab, indIndex, "law")}
                      className={`flex flex-col items-center justify-center p-2 rounded border transition-all ${
                        indicator.reformState.law
                          ? "bg-blue-50 border-blue-500 ring-1 ring-blue-200"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Gavel
                        size={16}
                        className={`mb-1 ${
                          indicator.reformState.law ? "text-blue-600" : "text-slate-400"
                        }`}
                      />
                      <span className={`text-[10px] font-bold uppercase ${
                        indicator.reformState.law ? "text-blue-700" : "text-slate-500"
                      }`}>
                        Legal Framework
                      </span>
                      <div className={`mt-1 w-8 h-1 rounded-full ${
                        indicator.reformState.law ? "bg-blue-500" : "bg-slate-300"
                      }`} />
                    </button>

                    {/* ATTITUDE */}
                    <button
                      onClick={() => toggleReform(activeTab, indIndex, "attitude")}
                      className={`flex flex-col items-center justify-center p-2 rounded border transition-all ${
                        indicator.reformState.attitude
                          ? "bg-purple-50 border-purple-500 ring-1 ring-purple-200"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Users
                        size={16}
                        className={`mb-1 ${
                          indicator.reformState.attitude ? "text-purple-600" : "text-slate-400"
                        }`}
                      />
                      <span className={`text-[10px] font-bold uppercase ${
                        indicator.reformState.attitude ? "text-purple-700" : "text-slate-500"
                      }`}>
                        Social Norms
                      </span>
                      <div className={`mt-1 w-8 h-1 rounded-full ${
                        indicator.reformState.attitude ? "bg-purple-500" : "bg-slate-300"
                      }`} />
                    </button>

                    {/* PRACTICE */}
                    <button
                      onClick={() => toggleReform(activeTab, indIndex, "practice")}
                      className={`flex flex-col items-center justify-center p-2 rounded border transition-all ${
                        indicator.reformState.practice
                          ? "bg-orange-50 border-orange-500 ring-1 ring-orange-200"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Scale
                        size={16}
                        className={`mb-1 ${
                          indicator.reformState.practice ? "text-orange-600" : "text-slate-400"
                        }`}
                      />
                      <span className={`text-[10px] font-bold uppercase ${
                        indicator.reformState.practice ? "text-orange-700" : "text-slate-500"
                      }`}>
                        Practices
                      </span>
                      <div className={`mt-1 w-8 h-1 rounded-full ${
                        indicator.reformState.practice ? "bg-orange-500" : "bg-slate-300"
                      }`} />
                    </button>
                  </div>

                  {/* Warning */}
                  {indicator.reformState.law && !indicator.reformState.practice && (
                    <div className="mt-2 flex items-start text-amber-600 text-[10px] bg-amber-50 p-2 rounded">
                      <AlertTriangle size={12} className="mr-1 mt-0.5" />
                      <span><strong>Implementation Gap:</strong> Law is passed, but practices lag.</span>
                    </div>
                  )}

                </div>
              ))}

            </CardContent>
          </Card>
        </div>

        {/* RIGHT — OUTPUT */}
        <div className="lg:col-span-3 space-y-6">

          {/* SCORE GAUGE */}
          <Card className="sticky top-6">
            <CardHeader className="bg-white border-b-0 pb-0">
              <h2 className="font-bold text-sm">Projected Impact</h2>
            </CardHeader>

            <CardContent className="flex flex-col items-center pt-2">
              
              <div className="w-48 h-48 relative flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className={`${getScoreColor(currentScore)} transition-all duration-700`}
                    strokeDasharray={`${currentScore}, 100`}
                    d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                </svg>

                <div className="absolute text-center">
                  <p className={`text-4xl font-bold ${getScoreColor(currentScore)}`}>
                    {currentScore.toFixed(1)}
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase">SIGI Score</p>
                </div>
              </div>

              <div className="grid grid-cols-2 w-full gap-2 mb-4">
                <div className="bg-slate-100 p-2 rounded text-center">
                  <p className="text-[10px] text-slate-500 uppercase">Current</p>
                  <p className="font-bold">{baseScore}</p>
                </div>

                <div className="bg-emerald-100 p-2 rounded text-center">
                  <p className="text-[10px] text-emerald-700 uppercase">Improvement</p>
                  <p className="font-bold text-emerald-700">
                    {(baseScore - currentScore).toFixed(1)}
                  </p>
                </div>
              </div>

              {/* GDP */}
              <div className="bg-slate-800 text-white p-4 rounded-lg w-full">
                <div className="flex justify-between text-xs mb-1">
                  <span>GDP Multiplier</span>
                  <TrendingUp size={14} className="text-emerald-400" />
                </div>

                <p className="text-3xl font-bold">+{gdpGain.toFixed(1)}%</p>

                <div className="h-1 w-full bg-slate-700 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${(gdpGain / 10) * 100}%` }}
                  ></div>
                </div>

                <p className="text-[9px] text-slate-400 mt-2">
                  Based on synergy between legal reforms, norms, and practices.
                </p>
              </div>

            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  );
}
