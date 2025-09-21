import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Access_Token_Field, roleString } from "../../utils/common";

export const useRoleNavigation = (role?: string) => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get(Access_Token_Field);

    if (!token) {
      navigate("/");
      return;
    }

    if (!role) return;

    if (role === roleString.super_admin) {
      navigate("/super-admin/dashboard");
    } else if (role === roleString.project_manager) {
      navigate("/project-manager/dashboard");
    } else if (role === roleString.team_lead) {
      navigate("/team-lead/dashboard");
    } else {
      navigate("/");
    }
  }, [role, navigate]);
};
