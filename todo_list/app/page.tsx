import React from "react";

export default function page() {
  return(
    <div className="min-h-screen
     bg-gradient-to-r from-violet-400 to-purple-300
    py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 ">Mes Taches </h1>
        {/*Add to form */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Ajouté une tache</h2>
          <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Titre"
                className="w-full p-2 border rounded-lg"
                />
          </div>
        </div>
      </div>
    </div>
  )
}
