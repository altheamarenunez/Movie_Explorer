
import React from 'react';
import { useForm, Link } from '@inertiajs/react';

export default function Register({ errors = {} }) {
    const { data, setData, post, processing } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(237,28,36,0.16),transparent_40%),#08080b] px-[15px] py-[25px] font-[Arial,sans-serif] text-white">
            <div className="w-full max-w-[430px] rounded-xl border border-[#29292f] bg-[#141418] px-[22px] py-7 sm:px-[38px] sm:py-[38px]">
                <div className="mb-[25px] text-center text-[23px] font-bold">
                    MOVIE<span className="text-[#ed1c24]">EXPLORER</span>
                </div>

                <h1 className="mb-[10px] text-center text-[30px] font-bold">
                    Create Account
                </h1>

                <p className="mb-[25px] text-center text-sm text-[#999]">
                    Join Movie Explorer and start discovering movies.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label
                            htmlFor="name"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            placeholder="Enter your full name"
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />

                        {errors.name && (
                            <p className="mt-1.5 text-xs text-[#ff666b]">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />

                        {errors.email && (
                            <p className="mt-1.5 text-xs text-[#ff666b]">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="password"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            placeholder="Create a password"
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />

                        {errors.password && (
                            <p className="mt-1.5 text-xs text-[#ff666b]">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="password_confirmation"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Confirm Password
                        </label>

                        <input
                            id="password_confirmation"
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            placeholder="Confirm your password"
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />
                    </div>

                    <button
                        className="mt-2 w-full rounded-md bg-[#ed1c24] p-[14px] font-bold text-white transition hover:bg-[#c9151c] disabled:cursor-not-allowed disabled:opacity-60"
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p className="mt-[25px] text-center text-[13px] text-[#999]">
                    Already have an account?{' '}
                    <Link
                        href="/login"
                        className="font-bold text-[#ff555b] no-underline hover:underline"
                    >
                        Sign In
                    </Link>
                </p>

                <Link
                    className="mt-5 block text-center text-[13px] text-[#aaa] no-underline hover:text-white"
                    href="/"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
