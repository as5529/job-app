"use client";

import React, { useState, useEffect } from 'react';


const mockJobPostings = [
  {
    id: 1,
    title: 'Full Stack Developer',
    company: 'Tech Solutions Inc.',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Experience with React and Node.js',
    responsibilities: 'Build and maintain full-stack applications',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=TS',
  },
  {
    id: 2,
    title: 'Node JS Developer',
    company: 'Node Solutions',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Strong Node.js and Express.js skills',
    responsibilities: 'Develop and deploy backend services',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=NS',
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    company: 'Creative Studio',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Proficiency in Figma and Adobe XD',
    responsibilities: 'Design and prototype user interfaces',
    logo: 'https://placehold.co/40x40/FF5722/ffffff?text=CS',
  },
  {
    id: 4,
    title: 'Full Stack Developer',
    company: 'Tech Solutions Inc.',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Experience with React and Node.js',
    responsibilities: 'Build and maintain full-stack applications',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=TS',
  },
  {
    id: 5,
    title: 'Full Stack Developer',
    company: 'Tech Solutions Inc.',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Experience with React and Node.js',
    responsibilities: 'Build and maintain full-stack applications',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=TS',
  },
  {
    id: 6,
    title: 'Node JS Developer',
    company: 'Node Solutions',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Strong Node.js and Express.js skills',
    responsibilities: 'Develop and deploy backend services',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=NS',
  },
  {
    id: 7,
    title: 'UX/UI Designer',
    company: 'Creative Studio',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Proficiency in Figma and Adobe XD',
    responsibilities: 'Design and prototype user interfaces',
    logo: 'https://placehold.co/40x40/FF5722/ffffff?text=CS',
  },
  {
    id: 8,
    title: 'Full Stack Developer',
    company: 'Tech Solutions Inc.',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Experience with React and Node.js',
    responsibilities: 'Build and maintain full-stack applications',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=TS',
  },
  {
    id: 9,
    title: 'Node JS Developer',
    company: 'Node Solutions',
    experience: '1-3 yr Exp',
    location: 'Onsite',
    salary: 120000,
    type: 'Full-time',
    description: 'A user-friendly interface lets you browse stunning photos and videos.',
    requirements: 'Strong Node.js and Express.js skills',
    responsibilities: 'Develop and deploy backend services',
    logo: 'https://placehold.co/40x40/000000/ffffff?text=NS',
  },
];


export default function Page() {
  const [jobPostings, setJobPostings] = useState(mockJobPostings);
  
  const [filters, setFilters] = useState({
    title: '',
    location: '',
    type: 'All',
    minSalary: 0,
    maxSalary: 200,
  });
  const [showJobModal, setShowJobModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  // UseEffect to control body overflow when the modal is open
  useEffect(() => {
    if (showJobModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showJobModal]);
  

  useEffect(() => {
    if (filters.minSalary > filters.maxSalary) {
      setFilters(prevFilters => ({
        ...prevFilters,
        minSalary: prevFilters.maxSalary,
      }));
    }
  }, [filters.minSalary, filters.maxSalary]);

  // Function to add a new job posting.
  const addJobPosting = (newJob) => {
    const newJobWithId = { ...newJob, id: jobPostings.length + 1 };
    setJobPostings(prevJobs => [newJobWithId, ...prevJobs]);
    setShowJobModal(false); // Close the modal after adding the job
  };

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value, type } = e.target;
    setFilters(prevFilters => ({
        ...prevFilters,
        [name]: type === 'range' ? parseInt(value, 10) : value
    }));
  };

  // Filter logic based on current state
  const filteredJobs = jobPostings.filter(job => {
    const titleMatch = job.title.toLowerCase().includes(filters.title.toLowerCase());
    const locationMatch = job.location.toLowerCase().includes(filters.location.toLowerCase());
    const typeMatch = filters.type === 'All' || job.type === filters.type;
    const salaryMatch = job.salary >= filters.minSalary * 1000 && job.salary <= filters.maxSalary * 1000;
    return titleMatch && locationMatch && typeMatch && salaryMatch;
  });

  // Show a simple info modal
  const showMessage = (msg) => {
    setModalMessage(msg);
    setShowInfoModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      {/* Tailwind CSS CDN, necessary for this single-file example */}
      <script src="https://cdn.tailwindcss.com"></script>
      <Navbar onPostJob={() => setShowJobModal(true)} />
      <main className="container mx-auto p-4 md:p-8">
        <FilterSection filters={filters} onFilterChange={handleFilterChange} />
        <JobList jobs={filteredJobs} onApply={() => showMessage('Application logic would go here.')} />
      </main>

      {/* "Create Job" Modal */}
      {showJobModal && <JobPostModal onClose={() => setShowJobModal(false)} onPublish={addJobPosting} />}
      
      {/* General Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-sm w-full mx-4 text-center">
            <p className="text-gray-800 text-lg mb-4">{modalMessage}</p>
            <button
              onClick={() => setShowInfoModal(false)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Navbar component
const Navbar = ({ onPostJob }) => (
  <nav className="bg-white shadow-sm sticky top-0 z-40">
    <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center justify-between w-full md:w-auto mb-4 md:mb-0">
        {/* SVG logo for the job board */}
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
          <rect x="2" y="2" width="20" height="20" rx="4" ry="4" stroke="#7C3AED" strokeWidth="2" fill="none"/>
          <path d="M7 11h10M7 15h7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h1 className="text-2xl font-bold text-gray-800">Job Board</h1>
      </div>
      <div className="flex-grow flex items-center justify-center space-x-6 md:space-x-8 text-gray-600 font-medium">
        <a href="#" className="hover:text-purple-600 transition-colors duration-200">Home</a>
        <a href="#" className="text-purple-600 font-bold transition-colors duration-200">Find Jobs</a>
        <a href="#" className="hover:text-purple-600 transition-colors duration-200">Find Talents</a>
        <a href="#" className="hover:text-purple-600 transition-colors duration-200">About us</a>
        <a href="#" className="hover:text-purple-600 transition-colors duration-200">Testimonials</a>
      </div>
      <button
        onClick={onPostJob}
        className="mt-4 md:mt-0 px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold rounded-full hover:from-purple-600 hover:to-purple-800 transition-colors duration-200 shadow-md"
      >
        Create Jobs
      </button>
    </div>
  </nav>
);

// Filter section component
const FilterSection = ({ filters, onFilterChange }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
    <div className="flex-grow grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
      {/* Search by Job Title */}
      <div className="relative flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          name="title"
          placeholder="Search by Job Title, Role"
          value={filters.title}
          onChange={onFilterChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
        />
      </div>
      {/* Preferred Location */}
      <div className="relative flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <input
          type="text"
          name="location"
          placeholder="Preferred Location"
          value={filters.location}
          onChange={onFilterChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
        />
      </div>
      {/* Job Type */}
      <div className="relative flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <select
          name="type"
          value={filters.type}
          onChange={onFilterChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors appearance-none"
        >
          <option value="All">Job type</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
      </div>
      {/* Salary Range */}
      <div className="flex flex-col md:col-span-1 p-2 border border-gray-300 rounded-lg">
        <span className="text-sm font-semibold text-gray-600 mb-1">Salary Range ($k)</span>
        <div className="flex items-center justify-between space-x-2">
            <span className="text-xs font-semibold text-purple-600">{filters.minSalary}k</span>
            <input
                type="range"
                min="0"
                max="200"
                name="minSalary"
                value={filters.minSalary}
                onChange={onFilterChange}
                className="w-full h-1 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            />
        </div>
        <div className="flex items-center justify-between space-x-2 mt-2">
            <span className="text-xs font-semibold text-purple-600">{filters.maxSalary}k</span>
            <input
                type="range"
                min="0"
                max="200"
                name="maxSalary"
                value={filters.maxSalary}
                onChange={onFilterChange}
                className="w-full h-1 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            />
        </div>
      </div>
    </div>
  </div>
);

// Job list component
const JobList = ({ jobs, onApply }) => (
  <section>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {jobs.length > 0 ? (
        jobs.map(job => (
          <JobCard key={job.id} job={job} onApply={onApply} />
        ))
      ) : (
        <p className="text-gray-500 text-center col-span-full">No jobs found matching your criteria.</p>
      )}
    </div>
  </section>
);

// Individual job card component
const JobCard = ({ job, onApply }) => (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200 flex flex-col relative">
    <div className="flex justify-between items-center mb-4">
      <img src={job.logo} alt={`${job.company} logo`} className="w-10 h-10 rounded-lg mr-4" />
      <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">24h Ago</span>
    </div>
    <div className="mb-4">
        <h4 className="text-xl font-bold text-gray-900">{job.title}</h4>
        <p className="text-sm text-gray-600">{job.company}</p>
    </div>
    <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{job.experience}</span>
      </div>
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>{job.location}</span>
      </div>
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v8m0-8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>${job.salary}</span>
      </div>
    </div>
    <ul className="text-gray-700 mb-4 text-sm flex-grow list-disc list-inside">
      <li>{job.description}</li>
      <li>Filter destinations based on interests and travel style, and create personalized.</li>
    </ul>
    <div className="flex justify-between items-center mt-auto">
      <button
        onClick={onApply}
        className="w-full py-3 bg-blue-500 text-white text-md font-semibold rounded-xl hover:bg-blue-600 transition-colors duration-200"
      >
        Apply Now
      </button>
    </div>
  </div>
);

// New Job Post Modal Component
const JobPostModal = ({ onClose, onPublish }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time', // Corrected to match filter options
    salary: '', // Simplified to a single salary input
    deadline: '',
    description: '',
    requirements: '',
    responsibilities: '',
    experience: '1-3 yr Exp', // Added experience
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePublish = () => {
    // Basic validation to prevent publishing an empty job
    if (!formData.title || !formData.company) {
      alert("Please fill out at least the Job Title and Company Name.");
      return;
    }
    
    const newJob = {
        title: formData.title,
        company: formData.company,
        location: formData.location || 'Remote', 
        type: formData.type,
        experience: formData.experience,
        salary: parseInt(formData.salary, 10) || 0, 
        description: formData.description,
        requirements: formData.requirements,
        responsibilities: formData.responsibilities,
        logo: `https://placehold.co/40x40/000000/ffffff?text=${formData.company.charAt(0).toUpperCase()}`, // Create a simple logo from the company's first letter
    };

    onPublish(newJob);
  };
  
  const handleSaveDraft = () => {
    
    console.log('Saving draft:', formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl w-full mx-4 my-8 relative max-h-[90vh] overflow-y-auto">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Job Opening</h3>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="title" className="text-sm font-semibold mb-2">Job Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Full Stack Developer"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="company" className="text-sm font-semibold mb-2">Company Name</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Amazon, Microsoft, Swiggy"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="location" className="text-sm font-semibold mb-2">Location</label>
            <select
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            >
                <option value="">Choose Preferred Location</option>
                <option value="Onsite">Onsite</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="type" className="text-sm font-semibold mb-2">Job Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            >
              {/* Corrected to match the mock data and filter options */}
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="salary" className="text-sm font-semibold mb-2">Salary ($)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
              <input
                type="number"
                id="salary"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                placeholder="e.g., 120000"
                className="w-full pl-6 pr-2 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="deadline" className="text-sm font-semibold mb-2">Application Deadline</label>
            <div className="relative">
              <input
                  type="date"
                  id="deadline"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors appearance-none"
              />
            </div>
          </div>
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <label htmlFor="description" className="text-sm font-semibold mb-2">Job Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Please share a description to let the candidate know more about the job role"
              rows="4"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none"
            />
          </div>
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <label htmlFor="requirements" className="text-sm font-semibold mb-2">Requirements</label>
            <textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              placeholder="List the required skills and qualifications for this role."
              rows="4"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none"
            />
          </div>
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <label htmlFor="responsibilities" className="text-sm font-semibold mb-2">Responsibilities</label>
            <textarea
              id="responsibilities"
              name="responsibilities"
              value={formData.responsibilities}
              onChange={handleInputChange}
              placeholder="Outline the day-to-day responsibilities for the candidate."
              rows="4"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none"
            />
          </div>
          <div className="col-span-1 md:col-span-2 flex justify-between items-center mt-4">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-6 py-2 bg-white text-gray-600 font-semibold rounded-full border border-gray-300 hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-2 shadow-sm"
            >
              <span>Save Draft</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-colors duration-200 flex items-center space-x-2 shadow-md"
            >
              <span>Publish</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
