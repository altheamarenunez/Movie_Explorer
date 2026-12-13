
import React from 'react';

export default function Home({ message }) {
    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
            <h1 className="text-5xl font-bold text-orange-500">
                Movie Explorer
            </h1>

            <p className="mt-4 text-gray-300 text-lg">
                {message}
            </p>

            <p className="mt-2 text-gray-400">
                React + Laravel + Inertia.js is working!
            </p>
        </div>
    );
}
