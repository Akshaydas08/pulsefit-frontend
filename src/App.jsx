import { useEffect,useState } from "react";
import { useAuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { BrowserRouter,Routes,Route,Navigate,useLocation } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Stack,
  Alert
} from "@mui/material";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import { setCredentials } from "./store/authSlice";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Dashboard from "./pages/Dashboard";
import ActivitiesPage from "./pages/ActivitiesPage";
import RecommendationsPage from "./pages/RecommendationsPage";
import ProfilePage from "./pages/ProfilePage";
import ActivityDetail from "./components/ActivityDetail";
import LoginPage from "./pages/LoginPage";
import RegisterProfilePage from "./pages/RegisterProfilePage";
import { getMyProfile, registerMyProfile } from "./services/api";

function Shell({user,onLogout}){const [mobileOpen,setMobileOpen]=useState(false);const location=useLocation();useEffect(()=>setMobileOpen(false),[location.pathname]);return <Box sx={{display:"flex",minHeight:"100vh",bgcolor:"background.default"}}><Sidebar/><Sidebar variant="temporary" mobileOpen={mobileOpen} onClose={()=>setMobileOpen(false)}/><Box sx={{flex:1,minWidth:0}}><Topbar onMenu={()=>setMobileOpen(true)} onLogout={onLogout} user={user}/><Box component="main" sx={{maxWidth:1600,mx:"auto",p:{xs:2,sm:3,lg:4}}}><Routes><Route path="/" element={<Dashboard user={user}/>}/><Route path="/activities" element={<ActivitiesPage/>}/><Route path="/activities/:id" element={<ActivityDetail/>}/><Route path="/recommendations" element={<RecommendationsPage/>}/><Route path="/profile" element={<ProfilePage user={user}/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Box></Box></Box>}
function LoginScreen({logIn}){return <Box sx={{minHeight:"100vh",display:"grid",placeItems:"center",p:2,background:"radial-gradient(ellipse at 50% 0%,#26331b 0%,#0b0d0b 55%)"}}><Box sx={{maxWidth:440,width:"100%",textAlign:"center",p:{xs:3,sm:5},border:"1px solid #30372c",borderRadius:5,bgcolor:"rgba(20,24,20,.9)"}}><Box sx={{width:58,height:58,bg:"primary.main",color:"#111",borderRadius:3,mx:"auto",display:"grid",placeItems:"center",fontSize:28,fontWeight:900,mb:2}}>P</Box><Typography variant="h4" fontWeight={900}>PULSE<span style={{color:"#B7F34A"}}>FIT</span></Typography><Typography color="text.secondary" mt={1} mb={3}>Your fitness journey, powered by data and AI.</Typography><Button fullWidth size="large" variant="contained" startIcon={<LoginRoundedIcon/>} onClick={() => logIn()}>Continue with Keycloak</Button><Typography variant="caption" color="text.secondary" display="block" mt={2}>Secure sign-in · OAuth 2.0 / OpenID Connect</Typography></Box></Box>}

export default function App() {
  const {
    token,
    tokenData,
    logIn,
    logOut,
    isAuthenticated,
  } = useAuthContext();

  const dispatch = useDispatch();

  const [authReady, setAuthReady] = useState(false);
  const [profileStatus, setProfileStatus] = useState("checking");
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState("");

  const authenticated = Boolean(
    token && isAuthenticated !== false
  );

  // Save authentication details
  useEffect(() => {
    if (token && tokenData) {
      localStorage.setItem("token", token);

      dispatch(
        setCredentials({
          token,
          user: tokenData,
        })
      );
    } else if (!token) {
      localStorage.removeItem("token");
    }

    setAuthReady(true);
  }, [token, tokenData, dispatch]);

  // Check whether the authenticated user has a profile
  useEffect(() => {
    if (!authReady) return;

    if (!authenticated) {
      setProfileStatus("unauthenticated");
      setProfile(null);
      return;
    }

    let cancelled = false;

    const checkProfile = async () => {
      setProfileStatus("checking");
      setProfileError("");

      try {
        const response = await getMyProfile();

        if (!cancelled) {
          setProfile(response.data);
          setProfileStatus("ready");
        }
      } catch (error) {
        if (cancelled) return;

        if (error.response?.status === 404) {
          setProfileStatus("registration");
        } else {
          setProfileError(
            "Could not check your profile. Please try again."
          );
          setProfileStatus("error");
        }
      }
    };

    checkProfile();

    return () => {
      cancelled = true;
    };
  }, [authReady, authenticated, token]);

  // Register the application profile
  const handleRegister = async (formData) => {
    const response = await registerMyProfile(formData);

    setProfile(response.data);
    setProfileStatus("ready");
  };

 const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("userId");

  logOut(undefined, undefined, {
    client_id: "oauth2-pkce-client",
    post_logout_redirect_uri: "http://localhost:3000",
  });
};

  if (!authReady || (
    authenticated &&
    profileStatus === "checking"
  )) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <BrowserRouter>
      {!authenticated ? (
        <LoginPage logIn={logIn} />
      ) : profileStatus === "registration" ? (
        <RegisterProfilePage
          user={tokenData}
          onRegister={handleRegister}
        />
      ) : profileStatus === "error" ? (
        <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 3 }}>
          <Stack spacing={2} alignItems="center">
            <Alert severity="error">{profileError}</Alert>
            <Button
              variant="contained"
              onClick={() => {
                setProfileStatus("checking");
                setProfileError("");
                getMyProfile()
                  .then((response) => {
                    setProfile(response.data);
                    setProfileStatus("ready");
                  })
                  .catch((error) => {
                    if (error.response?.status === 404) {
                      setProfileStatus("registration");
                    } else {
                      setProfileError("Could not check your profile. Please try again.");
                      setProfileStatus("error");
                    }
                  });
              }}
            >
              Retry
            </Button>
            <Button onClick={handleLogout}>Logout</Button>
          </Stack>
        </Box>
      ) : profileStatus === "ready" ? (
        <Shell
          user={profile || tokenData}
          onLogout={handleLogout}
        />
      ) : (
        <CircularProgress />
      )}
    </BrowserRouter>
  );
}
