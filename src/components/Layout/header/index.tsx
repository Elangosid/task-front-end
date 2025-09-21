import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch, RootState } from '../../../Store';
import { logout } from '../../../features/authSlice';
import { roleString } from '../../../utils/common';
import { useEffect } from 'react';
import { fetchUserProfile } from '../../../features/userSlice';
import { Link } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.profile);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const getDashboardTitle = () => {
        switch (user?.role) {
            case roleString.super_admin:
                return "Super Admin Dashboard";
            case roleString.project_manager:
                return "Project Manager Dashboard";
            case roleString.team_lead:
                return "Team Lead Dashboard";
            default:
                return "Dashboard";
        }
    };

    useEffect(() => {
        dispatch(fetchUserProfile())
    }, [dispatch])

    return (
        <header className="bg-purple-700 text-white p-4 flex justify-between items-center shadow">
            <h1 onClick={() => roleString.super_admin ? navigate('/super-admin/dashboard') : null} className="text-2xl font-bold cursor-pointer">{getDashboardTitle()}</h1>
            {
                user?.role === roleString.super_admin ? (
                    <div className="flex space-x-5">
                        <Link
                            to="/super-admin/project-manager"
                            className="font-medium text-center cursor-pointer hover:underline"
                        >
                            Project Manager
                        </Link>
                    </div>
                ) : null
            }

            <div className="flex items-center gap-4">
                <span className="font-medium">{user?.name}</span>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white font-semibold transition"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Header;
