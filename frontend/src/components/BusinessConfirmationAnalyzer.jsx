import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import documentData from '../data/documentData';
import { assayComposition, preciousMetals, paymentStructure, marketComparison, riskFactors, qualityAnalysis, financialProjection } from '../data/analysisData';
import TabButton from './TabButton';
import StatusBadge from './StatusBadge';
import RiskIndicator from './RiskIndicator';

const BusinessConfirmationAnalyzer = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#c0c0c0', '#ffd700'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Business Confirmation Analyzer</h1>
              <p className="text-gray-600 mt-2">Comprehensive analysis of {documentData.material}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Document Date</div>
              <div className="text-lg font-semibold">{documentData.date}</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 bg-white p-4 rounded-xl shadow-sm">
          <TabButton id="overview" label="📋 Overview" active={activeTab === 'overview'} onClick={setActiveTab} />
          <TabButton id="quality" label="🧪 Quality Analysis" active={activeTab === 'quality'} onClick={setActiveTab} />
          <TabButton id="financial" label="💰 Financial Terms" active={activeTab === 'financial'} onClick={setActiveTab} />
          <TabButton id="risk" label="⚠️ Risk Assessment" active={activeTab === 'risk'} onClick={setActiveTab} />
          <TabButton id="projections" label="📈 Projections" active={activeTab === 'projections'} onClick={setActiveTab} />
        </div>

        {/* Content Sections */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Deal Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">📄 Deal Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-600">Seller:</span>
                    <span className="text-gray-800">{documentData.seller}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-600">Buyer:</span>
                    <div className="text-right">
                      <div className="text-gray-800">{documentData.correctedBuyer}</div>
                      <div className="text-sm text-red-500 line-through">{documentData.originalBuyer}</div>
                    </div>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-600">Material:</span>
                    <span className="text-gray-800">{documentData.material}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-600">Quantity:</span>
                    <span className="text-gray-800">{documentData.quantity}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-600">Delivery:</span>
                    <span className="text-gray-800">{documentData.delivery}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-medium text-gray-600">Shipment:</span>
                    <span className="text-gray-800">{documentData.shipmentPeriod}</span>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">📊 Key Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-700">${documentData.tcRate}</div>
                    <div className="text-sm text-blue-600">TC Rate (USD/DMT)</div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-700">${documentData.rcRate}</div>
                    <div className="text-sm text-green-600">RC Rate (USD/toz)</div>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
                    <div className="text-2xl font-bold text-purple-700">{documentData.assay.pb}%</div>
                    <div className="text-sm text-purple-600">Lead Content</div>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-4">
                    <div className="text-2xl font-bold text-yellow-700">{documentData.assay.ag}</div>
                    <div className="text-sm text-yellow-600">Silver (g/t)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Metal Composition</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={assayComposition}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, value}) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {assayComposition.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Payment Structure</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={paymentStructure}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, value}) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {paymentStructure.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">🧪 Quality Analysis</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-blue-800">Lead Grade</h4>
                    <StatusBadge status={qualityAnalysis.leadGrade.status} />
                  </div>
                  <div className="text-2xl font-bold text-blue-700">{qualityAnalysis.leadGrade.value}%</div>
                  <div className="text-sm text-blue-600">Benchmark: {qualityAnalysis.leadGrade.benchmark}%</div>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-yellow-800">Silver Content</h4>
                    <StatusBadge status={qualityAnalysis.silverContent.status} />
                  </div>
                  <div className="text-2xl font-bold text-yellow-700">{qualityAnalysis.silverContent.value} g/t</div>
                  <div className="text-sm text-yellow-600">Benchmark: {qualityAnalysis.silverContent.benchmark} g/t</div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-green-800">Zinc Content</h4>
                    <StatusBadge status={qualityAnalysis.zincContent.status} />
                  </div>
                  <div className="text-2xl font-bold text-green-700">{qualityAnalysis.zincContent.value}%</div>
                  <div className="text-sm text-green-600">Benchmark: {qualityAnalysis.zincContent.benchmark}%</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Impurity Levels</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(qualityAnalysis.impurities).map(([key, data]) => (
                    <div key={key} className="bg-white rounded p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-700">{key.toUpperCase()}</span>
                        <StatusBadge status={data.status} />
                      </div>
                      <div className="text-sm text-gray-600">
                        Current: {data.current}% | Max: {data.max}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Precious Metals Content</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={preciousMetals}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value, name, props) => [`${value} ${props.payload.unit}`, 'Content']} />
                  <Bar dataKey="value" fill="#ffd700" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">💰 Pricing Terms</h3>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-4">
                    <div className="font-semibold text-red-800">Treatment Charge (TC)</div>
                    <div className="text-2xl font-bold text-red-700">${documentData.tcRate} USD/DMT</div>
                    <div className="text-sm text-red-600">Above market average (~$280)</div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
                    <div className="font-semibold text-blue-800">Refining Charge (RC) - Silver</div>
                    <div className="text-2xl font-bold text-blue-700">${documentData.rcRate} USD/toz</div>
                    <div className="text-sm text-blue-600">Competitive rate for silver recovery</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="font-semibold text-gray-700">Pricing Basis</div>
                    <div className="text-sm text-gray-600 mt-1">{documentData.pricing}</div>
                    <div className="text-sm text-gray-500">QP: {documentData.quotationalPeriod}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">💳 Payment Terms</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-800">Prepayment (30%)</div>
                    <div className="text-sm text-gray-600 mt-1">{documentData.paymentTerms.prepayment}</div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-800">Provisional Payment (95%)</div>
                    <div className="text-sm text-gray-600 mt-1">{documentData.paymentTerms.provisional}</div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-800">Final Payment</div>
                    <div className="text-sm text-gray-600 mt-1">{documentData.paymentTerms.final}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Market Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marketComparison} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="current" fill="#ff6b6b" name="Current Rate" />
                  <Bar dataKey="market" fill="#4ecdc4" name="Market Average" />
                  <Bar dataKey="benchmark" fill="#45b7d1" name="Industry Benchmark" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'risk' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-gray-800">⚠️ Risk Assessment</h3>
              
              <div className="space-y-4">
                {riskFactors.map((risk, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{risk.factor}</h4>
                      <RiskIndicator impact={risk.impact} />
                    </div>
                    <p className="text-gray-600 mb-3">{risk.description}</p>
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-3">
                      <p className="text-sm text-blue-800">
                        <strong>Recommendation:</strong> {risk.recommendation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-800 mb-4">🎯 Overall Risk Assessment</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600">1</div>
                    <div className="text-sm text-gray-600">High Risk Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600">1</div>
                    <div className="text-sm text-gray-600">Medium Risk Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">2</div>
                    <div className="text-sm text-gray-600">Positive Factors</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-800">🔍 Document Change Analysis</h3>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <span className="text-yellow-600 mr-2">⚠️</span>
                  <h4 className="font-semibold text-yellow-800">Buyer Information Modified</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="text-red-600 mr-2">❌</span>
                    <span className="line-through text-gray-500">Original: Company A, John Materials</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-600 mr-2">✅</span>
                    <span className="text-gray-800">Updated: Company D Development Co</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-white rounded border-l-4 border-yellow-400">
                  <p className="text-sm text-gray-700">
                    <strong>Action Required:</strong> Verify new buyer's creditworthiness and payment history before proceeding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projections' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">📈 Shipment & Revenue Projections</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={financialProjection}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="volume" fill="#8884d8" name="Volume (DMT)" />
                  <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#82ca9d" strokeWidth={3} name="Revenue (USD)" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4 text-gray-800">💼 Financial Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Total Volume:</span>
                    <span className="text-lg font-bold">1,500 DMT</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Estimated TC Revenue:</span>
                    <span className="text-lg font-bold text-green-600">$480,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Silver RC Revenue:</span>
                    <span className="text-lg font-bold text-blue-600">~$61,125</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-green-100 rounded border-l-4 border-green-400">
                    <span className="font-bold">Total Estimated Revenue:</span>
                    <span className="text-xl font-bold text-green-700">$541,125</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4 text-gray-800">📊 Key Performance Indicators</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                    <div>
                      <div className="font-medium text-gray-700">Lead Recovery Rate</div>
                      <div className="text-sm text-gray-500">Based on 65% Pb content</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">97.5%</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                    <div>
                      <div className="font-medium text-gray-700">Silver Recovery Rate</div>
                      <div className="text-sm text-gray-500">Based on 815 g/t Ag content</div>
                    </div>
                    <div className="text-2xl font-bold text-yellow-600">95.0%</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                    <div>
                      <div className="font-medium text-gray-700">Quality Premium</div>
                      <div className="text-sm text-gray-500">High-grade concentrate bonus</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">+$15/DMT</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded">
                    <div>
                      <div className="font-medium text-blue-700">Profitability Index</div>
                      <div className="text-sm text-blue-500">Revenue per DMT</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-700">$361</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-800">🎯 Optimization Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-green-600 mr-2">💡</span>
                    <h4 className="font-semibold text-green-800">Pricing Optimization</h4>
                  </div>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Negotiate TC reduction to $280/DMT (-$60,000)</li>
                    <li>• Consider volume bonus for 1,500+ DMT</li>
                    <li>• Lock in silver pricing at current rates</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-blue-600 mr-2">🚚</span>
                    <h4 className="font-semibold text-blue-800">Logistics Optimization</h4>
                  </div>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Schedule even monthly shipments</li>
                    <li>• Optimize container utilization</li>
                    <li>• Consider freight consolidation savings</li>
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-purple-600 mr-2">🛡️</span>
                    <h4 className="font-semibold text-purple-800">Risk Mitigation</h4>
                  </div>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• Implement buyer credit insurance</li>
                    <li>• Add force majeure clauses</li>
                    <li>• Consider hedging for metal prices</li>
                  </ul>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-orange-600 mr-2">📋</span>
                    <h4 className="font-semibold text-orange-800">Quality Assurance</h4>
                  </div>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• Independent surveyor verification</li>
                    <li>• Monthly quality audits</li>
                    <li>• Penalty clauses for off-spec material</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">📄 Business Confirmation Analysis Complete</p>
            <div className="flex justify-center space-x-4 text-sm">
              <span>🏢 Seller: {documentData.seller}</span>
              <span>•</span>
              <span>🏭 Material: Lead Concentrate</span>
              <span>•</span>
              <span>📅 Period: {documentData.shipmentPeriod}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessConfirmationAnalyzer;