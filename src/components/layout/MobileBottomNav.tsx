import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Dumbbell, TrendingUp, User } from "lucide-react";

export const MobileBottomNav: React.FC = () => {
  const navItems = [
    { label: "HOME", path: "/", icon: Home },
    { label: "WORKOUT", path: "/workout", icon: Dumbbell },
    { label: "PROGRESS", path: "/progress", icon: TrendingUp },
    { label: "PROFILE", path: "/profile", icon: User }
  ];

  return (
    <nav className="fixed bottom-4 left-4 right-4 max-w-sm mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-full shadow-2xl z-40 p-1.5 ring-1 ring-white/10">
      <div className="flex items-center justify-around w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1.5 px-3 rounded-full text-[10px] font-extrabold tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-slate-800/90 text-lime-400 border border-lime-400/40 shadow-lg shadow-lime-400/10 scale-105"
                    : "text-slate-400 hover:text-slate-200"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className={isActive ? "text-lime-400 stroke-[2.5]" : "stroke-[1.8]"} />
                  <span className="mt-0.5">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
