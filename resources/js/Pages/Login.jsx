
import React from 'react';

export default function Login({ errors = {}, old = {} }) {
    const csrfToken =
        document.querySelector('meta[name="csrf-token"]')?.content || '';

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(237,28,36,0.16),transparent_40%),#08080b] px-4 py-6 font-[Arial,sans-serif] text-white">
            <div className="w-full max-w-[430px] rounded-xl border border-[#29292f] bg-[#141418] px-6 py-9 sm:px-[38px]">
                <div className="mb-[30px] text-center text-[23px] font-bold">
                    MOVIE<span className="text-[#ed1c24]">EXPLORER</span>
                </div>

                <h1 className="mb-2 text-center text-3xl font-bold">
                    Welcome Back
                </h1>

                <p className="mb-[30px] text-center text-sm text-[#999]">
                    Sign in to continue your movie adventure.
                </p>

                <form action="/login" method="POST">
                    <input type="hidden" name="_token" value={csrfToken} />

                    <div className="mb-[18px]">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            defaultValue={old.email || ''}
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />

                        {errors.email && (
                            <p className="mt-1.5 text-xs text-[#ff666b]">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="mb-[18px]">
                        <label
                            htmlFor="password"
                            className="mb-2 block text-[13px] text-[#ddd]"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            required
                            className="w-full rounded-md border border-[#35353d] bg-[#202026] p-[13px] text-white outline-none transition focus:border-[#ed1c24]"
                        />

                        {errors.password && (
                            <p className="mt-1.5 text-xs text-[#ff666b]">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <label className="my-[18px] flex items-center gap-2 text-[13px] text-[#aaa]">
                        <input
                            type="checkbox"
                            name="remember"
                            value="1"
                            className="accent-[#ed1c24]"
                        />
                        Remember me
                    </label>

                    <button
                        className="w-full rounded-md bg-[#ed1c24] p-[14px] font-bold text-white transition hover:bg-[#c9151c]"
                        type="submit"
                    >
                        Sign In
                    </button>
                </form>

                <p className="mt-[25px] text-center text-[13px] text-[#999]">
                    Don't have an account?{' '}
                    <a
                        href="/register"
                        className="font-bold text-[#ff555b] no-underline hover:underline"
                    >
                        Register
                    </a>
                </p>

                <a
                    className="mt-5 block text-center text-[13px] text-[#aaa] no-underline hover:text-white"
                    href="/"
                >
                    Back to Home
                </a>
            </div>
        </div>
    );
}
