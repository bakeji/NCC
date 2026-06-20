import { useAuth } from '@/lib/authContext';
import {
 
  LogOut,
  ChevronDown,
} from 'lucide-react';

interface userMenuProps{
   clickUser: () => void
}
export default function UserMenu({clickUser}:userMenuProps ){

  const {user} = useAuth()
  const userFirstLetter =user?.displayName?.[0] ||user?.email?.[0] || "A";
  const userName = user?.displayName || user?.email?.split('@')[0] || "Admin"


   return(
              <button
                  onClick={() => clickUser()}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
                    {userFirstLetter}
                  </div>
                  <span className="hidden sm:block">{userName}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
   )
}