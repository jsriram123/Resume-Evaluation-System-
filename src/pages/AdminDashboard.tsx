import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Users, FileText, TrendingUp, Eye, Calendar, Award, BarChart3 } from 'lucide-react';
import { ResumeAnalysis, AdminFilters } from '../types';

const AdminDashboard: React.FC = () => {
  const [analyses, setAnalyses] = useState<ResumeAnalysis[]>([]);
  const [filteredAnalyses, setFilteredAnalyses] = useState<ResumeAnalysis[]>([]);
  const [filters, setFilters] = useState<AdminFilters>({
    jobRole: '',
    minScore: 0,
    maxScore: 100,
    location: '',
    verdict: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAnalysis, setSelectedAnalysis] = useState<ResumeAnalysis | null>(null);

  useEffect(() => {
    // Load analyses from localStorage
    const storedAnalyses = JSON.parse(localStorage.getItem('resumeAnalyses') || '[]');
    setAnalyses(storedAnalyses);
    setFilteredAnalyses(storedAnalyses);
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = analyses.filter(analysis => {
      const matchesScore = analysis.relevanceScore >= filters.minScore && 
                          analysis.relevanceScore <= filters.maxScore;
      const matchesVerdict = !filters.verdict || analysis.verdict === filters.verdict;
      const matchesRole = !filters.jobRole || 
        analysis.jobDescription.roleTitle.toLowerCase().includes(filters.jobRole.toLowerCase());
      const matchesSearch = !searchTerm || 
        analysis.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.studentEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.jobDescription.roleTitle.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesScore && matchesVerdict && matchesRole && matchesSearch;
    });

    setFilteredAnalyses(filtered);
  }, [analyses, filters, searchTerm]);

  const handleExport = () => {
    const csvData = filteredAnalyses.map(analysis => ({
      'Student Name': analysis.studentName,
      'Email': analysis.studentEmail,
      'Job Role': analysis.jobDescription.roleTitle,
      'Relevance Score': analysis.relevanceScore,
      'Verdict': analysis.verdict,
      'Missing Skills': analysis.missingSkills.join('; '),
      'Date': new Date(analysis.createdAt).toLocaleDateString()
    }));

    const csvContent = [
      Object.keys(csvData[0] || {}).join(','),
      ...csvData.map(row => Object.values(row).map(val => `"${val}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume_analyses.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'High': return 'text-green-700 bg-green-100 border-green-200';
      case 'Medium': return 'text-orange-700 bg-orange-100 border-orange-200';
      case 'Low': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 50) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const stats = {
    total: analyses.length,
    highFit: analyses.filter(a => a.verdict === 'High').length,
    mediumFit: analyses.filter(a => a.verdict === 'Medium').length,
    lowFit: analyses.filter(a => a.verdict === 'Low').length,
    avgScore: analyses.length > 0 ? Math.round(analyses.reduce((acc, a) => acc + a.relevanceScore, 0) / analyses.length) : 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Placement Team Dashboard</h1>
          <p className="text-gray-600">Comprehensive admin panel for managing and reviewing candidate resume analyses</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.total}</h3>
                <p className="text-gray-600 font-medium">Total Submissions</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-green-600">{stats.highFit}</h3>
                <p className="text-gray-600 font-medium">High Fit Candidates</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-orange-600">{stats.mediumFit}</h3>
                <p className="text-gray-600 font-medium">Medium Fit</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-purple-600">{stats.avgScore}%</h3>
                <p className="text-gray-600 font-medium">Average Score</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search candidates, emails, or job roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <select
                value={filters.verdict}
                onChange={(e) => setFilters({...filters, verdict: e.target.value})}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">All Verdicts</option>
                <option value="High">High Fit</option>
                <option value="Medium">Medium Fit</option>
                <option value="Low">Low Fit</option>
              </select>

              <input
                type="text"
                placeholder="Job Role"
                value={filters.jobRole}
                onChange={(e) => setFilters({...filters, jobRole: e.target.value})}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600 font-medium">Score:</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={filters.minScore}
                  onChange={(e) => setFilters({...filters, minScore: parseInt(e.target.value) || 0})}
                  className="w-20 px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Min"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={filters.maxScore}
                  onChange={(e) => setFilters({...filters, maxScore: parseInt(e.target.value) || 100})}
                  className="w-20 px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Max"
                />
              </div>

              <button
                onClick={handleExport}
                className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all font-medium shadow-lg"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Candidate Analyses ({filteredAnalyses.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Candidate
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Job Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verdict
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Missing Skills
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAnalyses.map((analysis) => (
                  <tr key={analysis.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{analysis.studentName}</div>
                        <div className="text-sm text-gray-500">{analysis.studentEmail}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 font-medium max-w-xs truncate">
                        {analysis.jobDescription.roleTitle}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getScoreColor(analysis.relevanceScore)}`}>
                        {analysis.relevanceScore}%
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getVerdictColor(analysis.verdict)}`}>
                        {analysis.verdict}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                      {analysis.missingSkills.length > 0 ? (
                        <div className="space-y-1">
                          {analysis.missingSkills.slice(0, 2).map((skill, index) => (
                            <span key={index} className="inline-block px-2 py-1 bg-red-50 text-red-600 rounded text-xs mr-1">
                              {skill}
                            </span>
                          ))}
                          {analysis.missingSkills.length > 2 && (
                            <span className="text-xs text-gray-400">
                              +{analysis.missingSkills.length - 2} more
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-green-600 text-xs font-medium">All skills matched</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(analysis.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedAnalysis(analysis)}
                        className="text-blue-600 hover:text-blue-900 flex items-center space-x-1 font-medium transition-colors"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredAnalyses.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">No analyses found matching your criteria</p>
                <p className="text-gray-500 text-sm mt-1">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>

        {/* Analysis Detail Modal */}
        {selectedAnalysis && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Detailed Analysis Report</h2>
                  <button
                    onClick={() => setSelectedAnalysis(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Candidate Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">Candidate Information</h3>
                    <p className="text-blue-800"><strong>Name:</strong> {selectedAnalysis.studentName}</p>
                    <p className="text-blue-800"><strong>Email:</strong> {selectedAnalysis.studentEmail}</p>
                    <p className="text-blue-800"><strong>Date:</strong> {new Date(selectedAnalysis.createdAt).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4">
                    <h3 className="font-semibold text-purple-900 mb-2">Job Role</h3>
                    <p className="text-purple-800 font-medium">{selectedAnalysis.jobDescription.roleTitle}</p>
                  </div>
                </div>

                {/* Score and Verdict */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Relevance Score</h3>
                    <div className={`text-4xl font-bold ${selectedAnalysis.relevanceScore >= 75 ? 'text-green-600' : selectedAnalysis.relevanceScore >= 50 ? 'text-orange-600' : 'text-red-600'} mb-2`}>
                      {selectedAnalysis.relevanceScore}%
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${selectedAnalysis.relevanceScore >= 75 ? 'bg-green-500' : selectedAnalysis.relevanceScore >= 50 ? 'bg-orange-500' : 'bg-red-500'}`}
                        style={{ width: `${selectedAnalysis.relevanceScore}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-center bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Fit Classification</h3>
                    <span className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-semibold border-2 ${getVerdictColor(selectedAnalysis.verdict)}`}>
                      {selectedAnalysis.verdict} Fit
                    </span>
                  </div>
                </div>

                {/* Feedback Message */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">AI Feedback</h3>
                  <p className="text-gray-700 leading-relaxed">{selectedAnalysis.feedbackMessage}</p>
                </div>

                {/* Skills Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Required Skills</h3>
                    <div className="space-y-2">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Must-Have</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedAnalysis.jobDescription.mustHaveSkills.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      {selectedAnalysis.jobDescription.goodToHaveSkills.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Good-to-Have</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedAnalysis.jobDescription.goodToHaveSkills.map((skill, index) => (
                              <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Missing Elements</h3>
                    <div className="space-y-3">
                      {selectedAnalysis.missingSkills.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedAnalysis.missingSkills.map((skill, index) => (
                              <span key={index} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm border border-red-200">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {selectedAnalysis.missingCertifications.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Certifications</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedAnalysis.missingCertifications.map((cert, index) => (
                              <span key={index} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm border border-yellow-200">
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Improvement Suggestions */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Improvement Suggestions</h3>
                  <div className="space-y-3">
                    {selectedAnalysis.improvementSuggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{index + 1}</span>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;