"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import { getUserBalance, markNotificationAsRead } from "@/utils/db/actions";
import {
    Menu,
    ChevronDown,
    LogIn,
    LogOut,
    Coins,
    User,
    Bell,
    Gift,
    Truck,
    BellRing,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Web3Auth, CHAIN_NAMESPACES, CONNECTOR_EVENTS, CONNECTOR_STATUS, WALLET_CONNECTORS, WEB3AUTH_NETWORK } from "@web3auth/modal";
import { toast } from "react-hot-toast";
import { LogoMark } from "@/components/app/Logo";
import { greeting } from "@/lib/waste";
import { Avatar } from "@/components/app/Avatar";
import { saveProfileImage } from "@/lib/profileImage";
import { LOGOUT_EVENT } from "@/lib/events";

// The Web3Auth project is chosen in settings (.env locally, environment variables on Vercel)
const clientID = process.env.NEXT_PUBLIC_WEB3AUTH_CLIENT_ID!;

const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0xaa36a7",
    rpcTarget: "https://sepolia.gateway.tenderly.co",
    displayName: "Ethereum Sepolia Testnet",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    ticker: "ETH",
    tickerName: "Ethereum",
    logo: "https://images.toruswallet.io/eth.svg",
};

const web3auth = new Web3Auth({
    clientId: clientID,
    web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
    chains: [chainConfig],
    defaultChainId: chainConfig.chainId,
    // Accounts here are identified by email, so offer only email and social logins.
    multiInjectedProviderDiscovery: false,
    modalConfig: {
        hideWalletDiscovery: true,
        connectors: {
            // The SDK expects an auth entry whenever `connectors` is set.
            [WALLET_CONNECTORS.AUTH]: { label: "auth", loginMethods: {} },
            [WALLET_CONNECTORS.METAMASK]: { label: "MetaMask", showOnModal: false },
        },
    },
});

// init() downloads settings from Web3Auth, which can be slow, and must not run twice.
// Page load and the Login button share one attempt; a failed attempt can be retried.
let web3authReady: Promise<void> | null = null;
const prepareWeb3Auth = () => {
    web3authReady ??= web3auth
        .init()
        .catch((error) => {
            web3authReady = null;
            throw error;
        });
    return web3authReady;
};

// `web3auth.connected` can be true for an old saved session with no wallet behind it,
// and getUserInfo() or logout() then throw "No wallet is connected". The status is reliable.
const hasSession = () =>
    web3auth.status === CONNECTOR_STATUS.CONNECTED ||
    web3auth.status === CONNECTOR_STATUS.AUTHORIZING ||
    web3auth.status === CONNECTOR_STATUS.AUTHORIZED;

type HeaderProps = {
    onMenuClick: () => void;
    totalEarnings: number;
};

const notificationIcon = (type: string) => (type === "assignment" ? Truck : type === "reward" ? Gift : BellRing);

export default function Header({ onMenuClick, totalEarnings }: HeaderProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoggedIn, setLoggedIn] = useState(false);
    const [userInfo, setUserInfo] = useState<any>(null);
    const [notification, setNotification] = useState<any[]>([]);
    const [balance, setBalance] = useState(0);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [isPreparing, setPreparing] = useState(true);
    const [hello, setHello] = useState({ greeting: "", date: "" });

    // Function to initialize the user
    const initializeUser = async () => {
        try {
            const user = await web3auth.getUserInfo();

            if (!user.email || !user.name) {
                throw new Error("Incomplete user information.");
            }

            console.log("User email:", user.email);
            console.log("User name:", user.name);

            // Get the user ID, creating the account on first login
            const fetchedUserId = await ensureUser(user.email, user.name);

            // Check if the user is banned
            const isBanned = await checkBanStatus(user.email);
            if (isBanned) {
                await web3auth.logout();
                setLoggedIn(false);
                throw new Error("You have been banned! Contact Admin for further assistance.");
            }

            // Store user data in state and localStorage
            setUserEmail(user.email);
            setUserName(user.name);
            setUserId(fetchedUserId);
            localStorage.setItem("userEmail", user.email);
            localStorage.setItem("userName", user.name);
            localStorage.setItem("userId", fetchedUserId);
            saveProfileImage(user.profileImage);

            // Fetch notifications and points
            await Promise.all([
                fetchNotifications(fetchedUserId),
                getUserBalance(Number(fetchedUserId)).then(setBalance),
            ]);

            return user; // Return user for further use if needed
        } catch (error: any) {
            console.error("Error initializing user:", error.message);
            throw error;
        }
    };

    // Effect to initialize Web3Auth on component mount
    useEffect(() => {
        let userRequested = false;

        // Runs after signing in and when a saved session is restored
        const handleConnected = async (event?: { reconnected?: boolean }) => {
            userRequested = true;
            if (!hasSession()) return;
            try {
                setLoggedIn(true);
                const user = await initializeUser();
                setUserInfo(user);
                if (event && !event.reconnected) toast.success("Login successful.");
            } catch (error: any) {
                console.error("Login failed:", error.message);
                toast.error(error.message || "Login failed.");
            }
        };
        web3auth.on(CONNECTOR_EVENTS.CONNECTED, handleConnected);

        const initWeb3Auth = async () => {
            try {
                await prepareWeb3Auth();
                setPreparing(false);
                if (!hasSession()) {
                    localStorage.removeItem("userId");
                    localStorage.removeItem("userName");
                    localStorage.removeItem("userEmail");
                    saveProfileImage(null);
                } else if (!userRequested) {
                    // Already connected before this component started listening
                    await handleConnected();
                }
            } catch (error: any) {
                toast.error(error.message || "Failed to initialize Web3Auth.");
            } finally {
                setPreparing(false);
            }
        };

        initWeb3Auth();

        return () => {
            web3auth.removeListener(CONNECTOR_EVENTS.CONNECTED, handleConnected);
        };
    }, []);

    // Greeting and date depend on the visitor's clock, so they are set in the browser
    useEffect(() => {
        const now = new Date();
        setHello({
            greeting: greeting(now),
            date: now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
        });
    }, []);

    // Keep the points pill current as the user moves around the app
    useEffect(() => {
        if (userId) getUserBalance(Number(userId)).then(setBalance).catch(() => {});
    }, [pathname, userId]);

    // Function to log in
    const login = async () => {
        try {
            setPreparing(true);
            await prepareWeb3Auth().finally(() => setPreparing(false));
            await web3auth.connect();
        } catch (error: any) {
            console.error("Login failed:", error.message);
            toast.error(error.message || "Login failed.");
        }
    };

    // Function to log out
    const logout = async () => {
        try {
            await web3auth.logout();
            setLoggedIn(false);
            setUserInfo(null);
            setNotification([]);
            setBalance(0);
            localStorage.removeItem("userEmail");
            localStorage.removeItem("userId");
            localStorage.removeItem("userName");
            saveProfileImage(null);
            toast.success("Logged out successfully.");
        } catch (error) {
            toast.error("Logout failed.");
        }
    };

    // The profile page's Logout button signs out here as well
    useEffect(() => {
        const onLogout = () => {
            if (hasSession()) logout();
        };
        window.addEventListener(LOGOUT_EVENT, onLogout);
        return () => window.removeEventListener(LOGOUT_EVENT, onLogout);
    });

    // Check if a user is banned
    const checkBanStatus = async (email: string): Promise<boolean> => {
        try {
            const response = await fetch(`/user/api/checkBanStatus`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) {
                throw new Error("Failed to check ban status.");
            }

            const data = await response.json();
            return data.banned;
        } catch (err: any) {
            throw new Error(err.message || "Error checking ban status.");
        }
    };

    // Returns the user's ID, creating the account if this email is new
    const ensureUser = async (email: string, name: string): Promise<string> => {
        const response = await fetch(`/user/api/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, name }),
        });
        const data = await response.json();
        if (!response.ok || !data.userId) {
            throw new Error("Could not load your account. Please try again.");
        }
        return String(data.userId);
    };

    // Fetch notifications
    const fetchNotifications = async (userId: string) => {
        try {
            const response = await fetch(`/user/api/getNotifications?userId=${userId}`);
            if (!response.ok) {
                throw new Error("Failed to fetch notifications");
            }
            const data = await response.json();
            setNotification(data.notifications || []);
        } catch (error) {
            console.error("Error fetching notifications:", error);
        }
    };

    // Only cleaner assignments need payment; other notifications are just marked as read
    const handleNotification = async (n: { id: number; type: string }) => {
        if (n.type === "assignment") {
            router.push(`/user/payment?type=residential&amount=500&notification=${n.id}`);
            return;
        }
        setNotification((list) => list.filter((item) => item.id !== n.id));
        await markNotificationAsRead(n.id);
    };

    const displayName = userInfo?.name || "Anonymous";

    return (
        <header className="sticky top-0 z-30 bg-cream/80 backdrop-blur-xl">
            <div className="mx-auto flex h-[4.75rem] w-full max-w-[120rem] items-center gap-3 px-4 sm:px-6 lg:px-[clamp(2.5rem,2.5vw,6rem)]">
                <Button
                    variant="outline"
                    size="icon"
                    className="shrink-0 lg:hidden"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                >
                    <Menu className="h-5 w-5" />
                </Button>
                <Link href="/user" className="flex items-center gap-2.5 lg:hidden">
                    <LogoMark tone="ink" className="h-8 w-8 rounded-[0.625rem]" />
                    <span className="hidden font-display text-lg font-bold tracking-tight sm:block">
                        Waste<span className="text-ink-700">Zero</span>
                    </span>
                </Link>

                <div className="hidden min-w-0 lg:block">
                    <p className="text-xs font-medium text-ink-400">{hello.date || " "}</p>
                    <p className="truncate font-display text-lg font-semibold tracking-tight text-ink">
                        {isLoggedIn && userInfo?.name
                            ? `${hello.greeting || "Hello"}, ${String(userInfo.name).split(" ")[0]}`
                            : "Welcome to WasteZero"}
                    </p>
                </div>

                <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
                    <Link
                        href="/user/rewards"
                        title="Your points"
                        className="hidden items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-sm ring-1 ring-ink-900/10 transition hover:ring-ink-900/20 sm:flex"
                    >
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-lime-600 text-white">
                            <Coins className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-bold tabular-nums text-ink">{balance.toLocaleString()}</span>
                        <span className="text-xs font-medium text-ink-400">pts</span>
                    </Link>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="icon" className="relative shrink-0" aria-label="Notifications">
                                <Bell className="h-[1.125rem] w-[1.125rem]" />
                                {notification.length > 0 && (
                                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[0.625rem] font-bold text-white ring-2 ring-cream">
                                        {notification.length}
                                    </span>
                                )}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[min(22rem,calc(100vw-2rem))] p-2">
                            <div className="flex items-center justify-between px-2 pb-2 pt-1">
                                <p className="font-display text-[0.9375rem] font-semibold">Notifications</p>
                                {notification.length > 0 && (
                                    <span className="chip bg-lime-100 text-ink-700">{notification.length} new</span>
                                )}
                            </div>
                            {notification.length > 0 ? (
                                notification.map((n, index) => {
                                    const Icon = notificationIcon(n.type);
                                    return (
                                        <DropdownMenuItem
                                            key={n.id || `notification-${index}`}
                                            onClick={() => handleNotification(n)}
                                            className="items-start gap-3 py-2.5"
                                        >
                                            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime-600 text-white">
                                                <Icon className="h-4 w-4" />
                                            </span>
                                            <span className="min-w-0">
                                                <span className="block text-sm font-semibold capitalize text-ink">{n.type}</span>
                                                <span className="mt-0.5 block text-xs leading-relaxed text-ink-500">{n.message}</span>
                                                {n.type === "assignment" && (
                                                    <span className="mt-1.5 block text-xs font-semibold text-ink-700">Pay Tk 500 to confirm →</span>
                                                )}
                                            </span>
                                        </DropdownMenuItem>
                                    );
                                })
                            ) : (
                                <div className="flex flex-col items-center px-3 py-8 text-center">
                                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime-600 text-white">
                                        <Bell className="h-5 w-5" />
                                    </span>
                                    <p className="mt-3 text-sm font-semibold text-ink">No new notifications</p>
                                    <p className="mt-0.5 text-xs text-ink-400">Updates about your pickups show up here.</p>
                                </div>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {!isLoggedIn ? (
                        <Button onClick={login} disabled={isPreparing} className="shrink-0 pl-5">
                            {isPreparing ? "Loading..." : "Login"}
                            <LogIn className="h-4 w-4" />
                        </Button>
                    ) : (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex shrink-0 items-center gap-2 rounded-full bg-white p-1 pr-2.5 shadow-sm ring-1 ring-ink-900/10 transition hover:ring-ink-900/20 md:pr-3.5">
                                    <Avatar src={userInfo?.profileImage} name={displayName} className="h-8 w-8 rounded-full text-xs" />
                                    <span className="hidden max-w-[8.75rem] truncate text-sm font-semibold text-ink md:block">
                                        {displayName}
                                    </span>
                                    <ChevronDown className="h-4 w-4 text-ink-400" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-60">
                                <div className="px-3 py-2">
                                    <p className="truncate text-sm font-semibold text-ink">{displayName}</p>
                                    <p className="truncate text-xs text-ink-400">{userEmail}</p>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/user/profile">
                                        <User className="h-4 w-4" />
                                        Profile
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/user/rewards">
                                        <Gift className="h-4 w-4" />
                                        Rewards
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    className=""
                                    onClick={logout}
                                >
                                    <LogOut className="h-4 w-4" />
                                    Sign Out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>
        </header>
    );
}
