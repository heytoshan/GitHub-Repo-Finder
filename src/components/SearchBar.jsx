import { motion } from 'framer-motion';

export default function SearchBar({ value, onChange, onSearch, loading }) {
  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="w-full max-w-2xl mx-auto relative group"
    >
      <div className="relative flex items-center w-full h-16 rounded-2xl bg-white dark:bg-gray-800 shadow-lg shadow-violet-500/5 focus-within:shadow-violet-500/20 border border-gray-100 dark:border-gray-700 focus-within:border-violet-500 dark:focus-within:border-violet-500 overflow-hidden transition-all duration-300">
        <div className="grid place-items-center h-full w-14 text-gray-400">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <input
          className="peer h-full w-full outline-none text-gray-800 dark:text-gray-100 pr-4 bg-transparent text-lg placeholder-gray-400"
          type="text"
          id="search"
          placeholder="Search GitHub username..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        
        <div className="h-full py-2 pr-2">
          <button
            type="submit"
            disabled={!value.trim() || loading}
            className="h-full px-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:from-violet-700 hover:to-fuchsia-700 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-violet-500/30 flex items-center justify-center min-w-[100px]"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </div>
    </motion.form>
  );
}
