import { useAuth } from "@/lib/authContext"
import{LogOut} from  'lucide-react';

export default function LogOutBtn(){
    const {logout} = useAuth()
    return(
        <button
            className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            onClick={() => {
            logout()
            }}
                >
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
        </button>
    )
}