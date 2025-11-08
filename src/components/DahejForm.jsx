import { useState } from 'react';
import { calculateDahej } from '../logic';
import { useNavigate } from 'react-router-dom';

function DahejForm() {
  const [formData, setFormData] = useState({
    age: '',
    height: '',
    skinColor: '',
    caste: '',
    job: '',
    salary: '',
  });

  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(formData).some((value) => !value)) {
      setError('Please fill in all fields.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const amount = calculateDahej(formData);
      setResult(amount);
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6"/>
        

        

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Age
            <span className="text-gray-400 ml-2" title="Enter your age in years">Info</span>
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age (e.g., 25)"
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Height (cm)
            <span className="text-gray-400 ml-2" title="Enter your height in centimeters">Info</span>
          </label>
          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="Enter your height (e.g., 170)"
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Skin Color
            <span className="text-gray-400 ml-2" title="Select your skin tone">Info</span>
          </label>
          <select
            name="skinColor"
            value={formData.skinColor}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          >
            <option value="">Select skin color</option>
            <option value="Very Fair">Very Fair</option>
            <option value="Pale Fair">Pale Fair</option>
            <option value="Wheatish">Wheatish</option>
            <option value="Olive">Olive</option>
            <option value="Medium Beige">Medium Beige</option>
            <option value="Dusky">Dusky</option>
            <option value="Brown">Brown</option>
            <option value="Deep Brown">Deep Brown</option>
            <option value="Very Dark">Very Dark</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Caste
            <span className="text-gray-400 ml-2" title="Select your caste category">Info</span>
          </label>
          <select
            name="caste"
            value={formData.caste}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          >
            <option value="">Select caste</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Job
            <span className="text-gray-400 ml-2" title="Select your job type">Info</span>
          </label>
          <select
            name="job"
            value={formData.job}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          >
            <option value="">Select job type</option>
            <option value="Government">Government</option>
            <option value="Private">Private</option>
            <option value="Jobless">Jobless</option>
            <option value="Business">Business</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 font-poppins">
            Salary (INR)
            <span className="text-gray-400 ml-2" title="Enter your annual salary in INR">Info</span>
          </label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter your salary (e.g., 500000)"
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#4B5EAA] focus:ring focus:ring-[#4B5EAA]/20 p-3 font-poppins transition-all duration-200"
            required
          />
        </div>

        {error && (
          <div className="text-red-500 text-sm text-center font-poppins">{error}</div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-red-100 border-2 border-red-500 text-black py-3 rounded-lg font-poppins font-semibold hover:bg-red-200 transition-all duration-200 transform hover:scale-105 ${
            isLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isLoading ? 'Calculating...' : 'Check Dahej Amount'}
        </button>

        {result !== null && (
          <div className="mt-6 text-center text-xl font-semibold text-[#0400ff] bg-red-100 p-4 rounded-lg animate-fadeIn font-poppins">
            You can get ₹{result.toLocaleString('en-IN')} in dahej
          </div>
        )}
      </form>

      <div className="mt-6">
        <button
          onClick={() => navigate('/consequences')}
          className="w-full border-2 border-red-500 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
        >
          Must Check Once before being happy
        </button>
      </div>
    </>
  );
}

export default DahejForm;