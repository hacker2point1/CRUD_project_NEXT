
'use client'

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Cookies } from 'react-cookie';

import { checkToken, logout, getProfile } from '@/redux/slice/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Menu, MenuItem, Avatar } from '@mui/material';
import { useRouter } from 'next/navigation';
import Link from "next/link";

export default function Navbar() {

    const dispatch = useDispatch();
    const { isloggedIn, name, profileImage, email } = useSelector((item) => item.auth);
    const cookies = new Cookies();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const router = useRouter();

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const Logout = () => {
        cookies.remove("token", { path: "/" });
        dispatch(logout());
        handleClose();
        router.push("/auth/signIn");
    };

    useEffect(() => {
        dispatch(checkToken());
        if (isloggedIn) {
            dispatch(getProfile());
        }
    }, [dispatch, isloggedIn]);

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar
                position="static"
                sx={{
                    background: "linear-gradient(135deg, #d4af7a, #c49b5f)",
                    boxShadow: "0 4px 20px rgba(212, 175, 122, 0.4)"
                }}
            >
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        sx={{ mr: 2 }}
                    >
                        {/* <MenuIcon /> */}
                    </IconButton>

                    <Typography variant="h6" sx={{ flexGrow: 1 }} >
                        CRUD
                    </Typography>

                    {isloggedIn && (
                        <div>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleMenu}
                                color="inherit"
                            >
                                <Avatar src={profileImage} alt={name}>
                                    {name ? name.charAt(0).toUpperCase() : 'U'}
                                </Avatar>
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorEl}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={open}
                                onClose={handleClose}
                            >
                                <MenuItem disabled>
                                    <Typography variant="body1">{name}</Typography>
                                </MenuItem>
                                <MenuItem onClick={() => { handleClose(); router.push('/profile'); }}>
                                    <Typography variant="body2">Profile Details</Typography>
                                </MenuItem>
                                <MenuItem onClick={() => { handleClose(); router.push('/auth/updatePassword'); }}>
                                    <Typography variant="body2" sx={{ color: "#1976d2", cursor: "pointer" }}>
                                        Update Password?
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={Logout}>
                                    <Typography variant="body2">Logout</Typography>
                                </MenuItem>
                            </Menu>
                        </div>
                    )}
                </Toolbar>
            </AppBar>
        </Box>
    );
}