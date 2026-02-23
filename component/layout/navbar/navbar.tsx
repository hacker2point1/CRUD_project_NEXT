
// 'use client'

// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import Toolbar from '@mui/material/Toolbar';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import { Cookies } from 'react-cookie';
// import Link from 'next/link';
// import { checkToken, logout } from '@/redux/slice/authSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { useEffect } from 'react';


// export default function Navbar() {

//     const dispatch = useDispatch()

//     const { isloggedIn } = useSelector(item => item.auth)

//     const cookies = new Cookies();


//     console.log(isloggedIn, "isloggedIn")



//     const Logout = () => {
//         cookies.remove("token", { path: "/" });
//         dispatch(logout())


//     }

//     useEffect((item) => {
//         dispatch(checkToken())

//     }, [isloggedIn])



//     return (
//         <Box sx={{ flexGrow: 1 }}>
//             <AppBar position="static">
//                 <Toolbar>
//                     <IconButton
//                         size="large"
//                         edge="start"
//                         color="inherit"
//                         aria-label="menu"
//                         sx={{ mr: 2 }}
//                     >
//                         <MenuIcon />
//                     </IconButton>
//                     <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
//                         News
//                     </Typography>
//                     {isloggedIn ? <Link href={"/auth/signIn"} color="inherit" onClick={() => Logout()}>Logout</Link> : ""}
//                 </Toolbar>
//             </AppBar>
//         </Box>
//     );
// }
'use client'

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Cookies } from 'react-cookie';
import Link from 'next/link';
import { checkToken, logout } from '@/redux/slice/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

export default function Navbar() {

    const dispatch = useDispatch();
    const { isloggedIn } = useSelector((item) => item.auth);
    const cookies = new Cookies();

    const Logout = () => {
        cookies.remove("token", { path: "/" });
        dispatch(logout());
    };

    useEffect(() => {
        dispatch(checkToken());
    }, [dispatch]);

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
                        <MenuIcon />
                    </IconButton>

                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        News
                    </Typography>

                    {isloggedIn && (
                        <Link
                            href="/auth/signIn"
                            onClick={Logout}
                            style={{
                                color: "white",
                                textDecoration: "none",
                                fontWeight: 500
                            }}
                        >
                            Logout
                        </Link>
                    )}
                </Toolbar>
            </AppBar>
        </Box>
    );
}