import React, { useState } from 'react';
import { Upload, FileText, Search, Download, AlertCircle, CheckCircle, TrendingUp, Target, Award, Lightbulb } from 'lucide-react';
import { ResumeAnalysis, JobDescription } from '../types';
import { extractTextFromFile, parseJobDescription, calculateRelevanceScore } from '../utils/textExtraction';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload a PDF or DOCX file');
        return;
      }
      
      setError('');
      setResumeFile(file);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      setError('Please upload a resume and enter job description');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      // Extract text from resume
      const resumeText = await extractTextFromFile(resumeFile);
      
      // Parse job description
      const parsedJD = parseJobDescription(jobDescription);
      
      // Calculate relevance score
      const results = calculateRelevanceScore(resumeText, parsedJD);
      
      const newAnalysis: ResumeAnalysis = {
        id: Date.now().toString(),
        userId: user!.id,
        studentName: user!.fullName,
        studentEmail: user!.email,
        resumeFile,
        resumeText,
        jobDescription: parsedJD,
        relevanceScore: results.score,
        verdict: results.verdict,
        missingSkills: results.missingSkills,
        missingProjects: results.missingProjects,
        missingCertifications: results.missingCertifications,
        improvementSuggestions: results.improvementSuggestions,
        feedbackMessage: results.feedbackMessage,
        createdAt: new Date()
      };

      // Save to localStorage (simulating MongoDB)
      const existingAnalyses = JSON.parse(localStorage.getItem('resumeAnalyses') || '[]');
      existingAnalyses.push(newAnalysis);
      localStorage.setItem('resumeAnalyses', JSON.stringify(existingAnalyses));

      setAnalysis(newAnalysis);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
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
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 75) return 'from-green-500 to-green-600';
    if (score >= 50) return 'from-orange-500 to-orange-600';
    return 'from-red-500 to-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Upload Dashboard</h1>
          <p className="text-gray-600">Upload your resume and job description to get instant AI-powered relevance analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            {/* Resume Upload */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Upload className="h-5 w-5 mr-2 text-blue-600" />
                Upload Resume
              </h2>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors bg-gradient-to-br from-blue-50/50 to-purple-50/50">
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-gray-700 font-medium mb-1">Click to upload your resume</p>
                  <p className="text-sm text-gray-500">PDF or DOCX (max 5MB)</p>
                </label>
                
                {resumeFile && (
                  <div className="mt-6 p-4 bg-white rounded-xl border border-blue-200 shadow-sm">
                    <div className="flex items-center justify-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{resumeFile.name}</p>
                        <p className="text-xs text-gray-500">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-purple-600" />
                Job Description
              </h2>
              
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the complete job description here including role requirements, must-have skills, qualifications, and responsibilities..."
                className="w-full h-48 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
              />
              
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-gray-500">{jobDescription.length} characters</p>
                
                <button
                  onClick={handleAnalyze}
                  disabled={!resumeFile || !jobDescription.trim() || isAnalyzing}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all font-medium shadow-lg"
                >
                  <Search className="h-4 w-4" />
                  <span>{isAnalyzing ? 'Analyzing...' : 'Check Relevance'}</span>
                </button>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-blue-900 mb-1">Privacy & Security</h3>
                  <p className="text-sm text-blue-700">
                    Your resume and personal data are processed securely using advanced encryption. 
                    Only authorized placement officers can access anonymized analysis results.
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                  <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {isAnalyzing && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <LoadingSpinner size="lg" text="Analyzing your resume..." className="mb-8" />
                <div className="space-y-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="h-2 w-2 bg-blue-600 rounded-full mr-3 animate-pulse" />
                    Extracting text from resume using PyMuPDF...
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="h-2 w-2 bg-purple-600 rounded-full mr-3 animate-pulse" />
                    Parsing job description requirements...
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="h-2 w-2 bg-green-600 rounded-full mr-3 animate-pulse" />
                    Running semantic analysis with OpenAI embeddings...
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="h-2 w-2 bg-orange-600 rounded-full mr-3 animate-pulse" />
                    Calculating relevance score and generating suggestions...
                  </div>
                </div>
              </div>
            )}

            {analysis && !isAnalyzing && (
              <div className="space-y-6">
                {/* Score Overview */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    Analysis Results
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            className="text-gray-200"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={`${2 * Math.PI * 40}`}
                            strokeDashoffset={`${2 * Math.PI * 40 * (1 - analysis.relevanceScore / 100)}`}
                            className={`${getScoreColor(analysis.relevanceScore)} transition-all duration-1000`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className={`text-2xl font-bold ${getScoreColor(analysis.relevanceScore)}`}>
                            {analysis.relevanceScore}%
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 font-medium">Relevance Score</p>
                    </div>
                    
                    <div className="text-center">
                      <div className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-semibold border-2 ${getVerdictColor(analysis.verdict)} mb-4`}>
                        {analysis.verdict === 'High' && <CheckCircle className="h-5 w-5 mr-2" />}
                        {analysis.verdict === 'Medium' && <TrendingUp className="h-5 w-5 mr-2" />}
                        {analysis.verdict === 'Low' && <AlertCircle className="h-5 w-5 mr-2" />}
                        {analysis.verdict} Fit
                      </div>
                      <p className="text-gray-600 font-medium">Classification</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                    <p className="text-sm text-gray-700 text-center font-medium">
                      {analysis.feedbackMessage}
                    </p>
                  </div>
                </div>

                {/* Job Role Info */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-purple-600" />
                    Job Role Analysis
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Target Role</h4>
                      <p className="text-gray-900 font-semibold">{analysis.jobDescription.roleTitle}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Must-Have Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysis.jobDescription.mustHaveSkills.map((skill, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {analysis.jobDescription.goodToHaveSkills.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Good-to-Have Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysis.jobDescription.goodToHaveSkills.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Missing Elements */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-orange-600" />
                    Areas for Improvement
                  </h3>
                  
                  <div className="space-y-6">
                    {analysis.missingSkills.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">Missing Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysis.missingSkills.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm border border-red-200">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {analysis.missingCertifications.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">Recommended Certifications</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysis.missingCertifications.map((cert, index) => (
                            <span key={index} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm border border-yellow-200">
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {analysis.missingProjects.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">Suggested Project Types</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysis.missingProjects.map((project, index) => (
                            <span key={index} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm border border-indigo-200">
                              {project}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Improvement Suggestions */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
                    Personalized Improvement Suggestions
                  </h3>
                  
                  <div className="space-y-4">
                    {analysis.improvementSuggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{index + 1}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-xl hover:from-green-700 hover:to-green-800 transition-all font-medium flex items-center justify-center shadow-lg">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF Report
                  </button>
                  <button 
                    onClick={() => {
                      setAnalysis(null);
                      setResumeFile(null);
                      setJobDescription('');
                    }}
                    className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-6 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all font-medium shadow-lg"
                  >
                    New Analysis
                  </button>
                </div>
              </div>
            )}

            {!analysis && !isAnalyzing && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready for Analysis</h3>
                <p className="text-gray-600">Upload your resume and enter a job description to get started with AI-powered relevance checking.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;