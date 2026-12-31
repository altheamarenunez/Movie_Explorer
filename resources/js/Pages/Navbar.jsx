
import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function Navbar() {
    const { auth } = usePage().props;
    const user = auth?.user;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <nav className="flex w-full flex-wrap items-center justify-between gap-[18px] border-b border-[#24242a] bg-[#08080b] px-[5%] py-[18px] font-[Arial,sans-serif] max-[700px]:justify-center">
            <Link
                href="/"
                className="whitespace-nowrap text-[21px] font-bold text-white no-underline"
            >
                MOVIE<span className="text-[#ed1c24]">EXPLORER</span>
            </Link>

            <div className="flex flex-wrap items-center gap-5 max-[700px]:justify-center max-[700px]:gap-[14px]">
                <Link href="/" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Home
                </Link>

                <Link href="/discover" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Discover
                </Link>

                <Link href="/movies/popular" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Popular
                </Link>

                <Link href="/discover/now-playing" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Now Playing
                </Link>

                <Link href="/discover/upcoming" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Upcoming
                </Link>

                <Link href="/discover/top-rated" className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]">
                    Top Rated
                </Link>

                {user && (
                    <Link
                        href="/my-watchlist"
                        className="text-[13px] text-[#aaa] no-underline transition-colors duration-200 hover:text-[#ed1c24]"
                    >
                        My Watchlist
                    </Link>
                )}
            </div>

            <div className="flex items-center gap-[10px]">
                {user ? (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="cursor-pointer rounded-[5px] border border-[#555] bg-transparent px-[14px] py-[9px] text-[13px] text-white transition-colors duration-200 hover:border-[#ed1c24] hover:bg-[#ed1c24]"
                    >
                        Logout
                    </button>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="rounded-[5px] px-[14px] py-[9px] text-[13px] text-white no-underline transition-colors duration-200 hover:bg-[#ed1c24]"
                        >
                            Login
                        </Link>

                        <Link
                            href="/register"
                            className="rounded-[5px] bg-[#ed1c24] px-[14px] py-[9px] text-[13px] text-white no-underline transition-colors duration-200 hover:bg-[#c9151c]"
                        >
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
