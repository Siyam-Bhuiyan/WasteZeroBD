"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import logo from "@/components/logo.png";
import {
  Menu,
  ChevronDown,
  LogIn,
  LogOut,
  Coins,
  Leaf,
  Search,
  User,
  Bell
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Web3Auth,
  CHAIN_NAMESPACES,
  CONNECTOR_EVENTS,
  WALLET_CONNECTORS,
  WEB3AUTH_NETWORK,
} from "@web3auth/modal";
import {
  getUnreadNotifications,
  getUserBalance,
  getUserByEmail,
  markNotificationAsRead,
} from "@/utils/db/actions";

const clientID = process.env.NEXT_PUBLIC_WEB3AUTH_CLIENT_ID!;

const chainConfig = {
  chainNamespace: CHAIN_NAMESPACES.EIP155,
  chainId: "0xaa36a7",
  rpcTarget: "https://ethereum-sepolia-rpc.publicnode.com",
  displayName: "Ethereum Sepolia Testnet",
  blockExplorerUrl: "https://sepolia.etherscan.io",
  ticker: "ETH",
  tickerName: "Ethereum",
  logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
};

const web3auth = new Web3Auth({
  clientId: clientID,
  web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
  chains: [chainConfig],
  defaultChainId: chainConfig.chainId,
  // Only offer email and social logins: accounts here are identified by email,
  // which wallet logins do not provide.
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

// init() must only run once, even if the effect runs again.
let web3authReady: Promise<void> | null = null;

type HeaderProps = {
  onMenuClick: () => void;
  totalEarnings: number;
};

export default function Header({ onMenuClick, totalEarnings }: HeaderProps) {
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [notification, setNotification] = useState<any[]>([]);
  const [balance, setBalance] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    // Runs after a fresh login and when a saved session is restored.
    const handleConnected = async () => {
      try {
        const user = await web3auth.getUserInfo();
        setLoggedIn(true);
        setUserInfo(user);

        if (user.email) {
          const name = user.name || "Anonymous User";
          localStorage.setItem("userEmail", user.email);
          localStorage.setItem("userName", name);
          const response = await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: user.email, name }),
          });

          if (!response.ok) {
            throw new Error("Failed to create or fetch user.");
          }

          const data = await response.json();
          if (data.userId) {
            localStorage.setItem("userId", data.userId);
          }
        }
      } catch (error) {
        console.error("Error loading the logged-in user:", error);
      }
    };

    web3auth.on(CONNECTOR_EVENTS.CONNECTED, handleConnected);

    const initWeb3Auth = async () => {
      try {
        web3authReady ??= web3auth.init();
        await web3authReady;
        console.log("Web3Auth initialized successfully.");
        if (web3auth.connected) await handleConnected();
      } catch (error) {
        web3authReady = null;
        console.error("Error initializing Web3Auth:", error);
      }
    };

    initWeb3Auth();
    return () => {
      web3auth.removeListener(CONNECTOR_EVENTS.CONNECTED, handleConnected);
    };
  }, []);

  const login = async () => {
    try {
      await web3auth.connect();
    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  const logout = async () => {
    try {
      await web3auth.logout();
      setLoggedIn(false);
      setUserInfo(null);
      localStorage.removeItem("userEmail");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="mr-2 md:mr-4" onClick={onMenuClick}>
            <Menu className="h-6 w-6" />
          </Button>
          <Link href="/" className="flex items-center">
  <Image src={logo} alt="Logo" className="h-8 w-8 mr-2" />
  <div className="flex flex-col">
    <span className="font-bold text-lg text-[#006747]">WasteZeroBangladesh</span>
  </div>
</Link>
        </div>
        <div className="flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="mr-2 relative">
                <Bell className="h-5 w-5" />
                {notification.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1 min-w-[1.2rem] h-5">
                    {notification.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              {notification.length > 0 ? (
                notification.map((n) => (
                  <DropdownMenuItem key={n.id}>
                    <div className="flex flex-col">
                      <span className="font-medium">{n.type}</span>
                      <span className="text-sm text-gray-500">{n.message}</span>
                    </div>
                  </DropdownMenuItem>
                ))
              ) : (
                <DropdownMenuItem>No new notifications</DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="mr-2 md:mr-4 flex items-center bg-gray-100 rounded-full px-2 md:px-3 py-1">
            <Coins className="h-4 w-4 md:h-5 md:w-5 mr-1 text-green-500" />
            <span className="font-semibold text-sm md:text-base text-gray-800">{balance.toFixed(2)}</span>
          </div>
          {!isLoggedIn ? (
            <Button
              onClick={login}
              className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 rounded-full shadow-sm transition-all hover:shadow"
            >
              Login
              <LogIn className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">{userInfo?.name || "Anonymous"}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2">
                <DropdownMenuItem className="p-2 hover:bg-gray-50">
                  <Link href="/profile" className="flex items-center gap-2 w-full">
                    <User className="h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                
<DropdownMenuItem className="p-2 hover:bg-gray-50">
  <Link href="/admin_auth" className="flex items-center gap-2 w-full">
    <User className="h-4 w-4" />
    Admin
  </Link>
</DropdownMenuItem>

                <DropdownMenuItem
                  className="p-2 hover:bg-gray-50 text-red-600"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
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
