import { useState } from 'react';
import { profile } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

export default function Profile() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [password, setPassword] = useState('');
    const [confirmedPassword, setConfirmedPassword] = useState('');
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        profile({
            name: name,
            email: email,
            password: password,
            confirmed_password: confirmedPassword,
        }, user.token).then((res) => {
            if(res.data.errors) {
                setErrors(res.data.errors);
            } else {
                localStorage.setItem('user', JSON.stringify({
                    ...user,
                    name: res.data.name,
                    email: res.data.email
                }));
                navigate('/dashboard');
            }
        });
    }

  return (
    <>
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-white shadow-md p-5">
                <h2 className="text-xl font-bold mb-6">My App</h2>
                <nav className="flex flex-col space-y-3">
                    <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
                    <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
                </nav>
            </aside>
        
            <div className="flex-1 flex flex-col">
                <header className="bg-white shadow px-6 py-4">
                    <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
                </header>
        
                <main className="flex-1 p-6">
                    <form onSubmit={submit} className="space-y-6 mt-4 max-w-md mx-auto border p-6 rounded-lg shadow-md bg-white">
                        <h2 className="text-2xl font-bold text-center">Profile</h2>
                        {errors.length > 0 && <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                            <ul className="list-disc pl-5 space-y-1 text-sm">
                                {errors.map((error, index) => (
                                    <li key={index}>{error}</li>
                                ))}
                            </ul>
                        </div>}
                        <div className="grid gap-2">
                            <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                                Name:
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                                Email:
                            </label>
                            <input
                                id="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter Email"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                                Password:
                            </label>
                            <input
                                id="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter Password"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                                Confirm Password:
                            </label>
                            <input
                                id="confirmed_password"
                                name="confirmed_password"
                                value={confirmedPassword}
                                onChange={(e) => setConfirmedPassword(e.target.value)}
                                type="password"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter Confirm Password"
                            />
                        </div>
                    
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition"
                        >
                            Submit
                        </button>
                    
                    </form>
                </main>
            </div>
        </div>
    </>
  );
}