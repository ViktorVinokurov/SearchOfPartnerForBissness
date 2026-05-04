import { useState } from "react";
import { useLocation } from "react-router-dom";

export const useMenu = () => {
    const location = useLocation();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = (cb?: ()=> void) => {
        setAnchorEl(null);
        cb && cb();
    };
    return { anchorEl, open, handleMenuOpen, handleClose, location };
};