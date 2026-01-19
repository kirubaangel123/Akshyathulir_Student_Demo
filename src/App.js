import React, { useState } from "react";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Collapse,
  Card,
  CardContent,
  Grid,
  IconButton,
  Avatar,
  Button,
  LinearProgress,
  Chip,
  Stack
} from "@mui/material";

// Look for your existing imports around Line 30 and update it to this:
import {
  ExpandLess,
  ExpandMore,
  Menu,
  Home,
  Dashboard,
  Person,
  School,
  Work,
  Assignment,
  EmojiEvents,
  Group,
  MenuBook,
  Campaign,
  Notifications,
  Settings,
  ArrowBack,
  CheckCircle, // Add this
  Timer,       // Add this
  Cancel       // Add this
} from "@mui/icons-material";

const drawerWidth = 260;
const PRIMARY_COLOR = "#1a3d35";
const BACKGROUND_COLOR = "#f7fff7";

/* ================= MAIN APP ================= */

export default function App() {
  // State to handle which dropdowns are open
  const [open, setOpen] = useState({
    learning: false,
    career: false,
    applications: false,
    competitions: false,
    network: false,
    resources: false
  });

  // State to handle which page is currently being viewed
  const [view, setView] = useState("home");

  const toggle = (key) => {
    setOpen({ ...open, [key]: !open[key] });
  };

  return (
    <Box sx={{ display: "flex", bgcolor: BACKGROUND_COLOR, minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            backgroundColor: PRIMARY_COLOR,
            color: "white",
            borderRight: "none"
          }
        }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight="bold">🎓 Student Panel</Typography>
        </Toolbar>

        <List>
          <ListItemButton onClick={() => setView("home")}>
            <ListItemIcon sx={{ color: "white" }}><Home /></ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon sx={{ color: "white" }}><Dashboard /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton onClick={() => setView("registration")}>
            <ListItemIcon sx={{ color: "white" }}><Person /></ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>

          {/* LEARNING */}
          <ListItemButton onClick={() => toggle("learning")}>
            <ListItemIcon sx={{ color: "white" }}><School /></ListItemIcon>
            <ListItemText primary="Learning" />
            {open.learning ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={open.learning} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {[
                "My Courses",
                "Skill Development",
                "Certifications",
                "Webinars",
                "Learning Path"
              ].map((text) => (
                <ListItemButton
                  key={text}
                  sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }}
                  onClick={() => {
                    if (text === "My Courses") setView("my-courses");
                    else if (text === "Skill Development") setView("skill-development");
                    else if (text === "Certifications") setView("certifications");
                    else if (text === "Webinars") setView("webinars");
                    else if (text === "Learning Path") setView("learning-path");
                    else setView("other");
                  }}
                >
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          {/* CAREER */}
          <ListItemButton onClick={() => toggle("career")}>
            <ListItemIcon sx={{ color: "white" }}><Work /></ListItemIcon>
            <ListItemText primary="Career" />
            {open.career ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open.career} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {["Internships", "Startup Projects", "Part-time Jobs"].map((text) => (
                <ListItemButton key={text} sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }} onClick={() => setView("other")}>
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          {/* APPLICATIONS */}
          <ListItemButton onClick={() => toggle("applications")}>
            <ListItemIcon sx={{ color: "white" }}><Assignment /></ListItemIcon>
            <ListItemText primary="Applications" />
            {open.applications ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open.applications} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {["My Applications", "Student Grants", "Project Funding"].map((text) => (
                <ListItemButton key={text} sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }} onClick={() => setView("other")}>
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          {/* COMPETITIONS */}
          <ListItemButton onClick={() => toggle("competitions")}>
            <ListItemIcon sx={{ color: "white" }}><EmojiEvents /></ListItemIcon>
            <ListItemText primary="Competitions" />
            {open.competitions ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open.competitions} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {["Hackathons", "Competitions", "Idea Submission"].map((text) => (
                <ListItemButton key={text} sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }} onClick={() => setView("other")}>
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          {/* NETWORK */}
          <ListItemButton onClick={() => toggle("network")}>
            <ListItemIcon sx={{ color: "white" }}><Group /></ListItemIcon>
            <ListItemText primary="Network" />
            {open.network ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open.network} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {["Mentorship", "Student Network", "Events", "Discussion Forum"].map((text) => (
                <ListItemButton key={text} sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }} onClick={() => setView("other")}>
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          {/* RESOURCES */}
          <ListItemButton onClick={() => toggle("resources")}>
            <ListItemIcon sx={{ color: "white" }}><MenuBook /></ListItemIcon>
            <ListItemText primary="Resources" />
            {open.resources ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open.resources} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {["Templates Library", "Toolkits", "Case Studies", "Research Papers"].map((text) => (
                <ListItemButton key={text} sx={{ pl: 9, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }} onClick={() => setView("other")}>
                  <ListItemText primary={text} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

          <ListItemButton>
            <ListItemIcon sx={{ color: "white" }}><Campaign /></ListItemIcon>
            <ListItemText primary="Campus Ambassador" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon sx={{ color: "white" }}><Notifications /></ListItemIcon>
            <ListItemText primary="Notifications" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon sx={{ color: "white" }}><Settings /></ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </List>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: PRIMARY_COLOR, boxShadow: "none" }}>
          <Toolbar>
            <IconButton color="inherit"><Menu /></IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
              Student Dashboard
            </Typography>
            <Avatar sx={{ bgcolor: BACKGROUND_COLOR, color: PRIMARY_COLOR }} />
          </Toolbar>
        </AppBar>

        {/* CONDITIONAL RENDERING LOGIC */}
        <Box>
          {view === "my-courses" && <MyCourses />}
          {view === "skill-development" && <SkillDevelopment />}
          {view === "certifications" && <Certifications />}
          {view === "webinars" && <Webinars />}
          {view === "learning-path" && <LearningPath />}
          {view === "home" && (
            <Box sx={{ p: 4 }}>
              <Typography variant="h4" fontWeight="bold" color={PRIMARY_COLOR}>Welcome</Typography>
              <Typography color="text.secondary">
                Select an option from the sidebar to view your progress.
              </Typography>
            </Box>
          )}

          {view === "other" && (
            <Box sx={{ p: 4 }}>
              <Typography variant="h4" fontWeight="bold">Coming Soon</Typography>
              <Typography color="text.secondary">
                This section is currently under development.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

/* ================= MY COURSES COMPONENT (UPDATED FOR CATEGORY CARDS) ================= */

function MyCourses() {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'completed', 'ongoing', 'rejected'

  // View: Overview (The 3 Main Cards)
  // Inside your MyCourses function, look for the 'overview' return:
  if (activeTab === "overview") {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR, mb: 1 }}>
          My Learning Modules
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={5}>
          Select a category to view your specific course progress
        </Typography>

        <Grid container spacing={5}> {/* Increased spacing for larger cards */}
          <SummaryCard
            title="Completed Courses"
            value="3"
            onClick={() => setActiveTab("completed")}
            clickable
          />
          <SummaryCard
            title="Ongoing Courses"
            value="5"
            onClick={() => setActiveTab("ongoing")}
            clickable
          />
          <SummaryCard
            title="Rejected Courses"
            value="1"
            onClick={() => setActiveTab("rejected")}
            clickable
          />
        </Grid>
      </Box>
    );
  }
  // View: Sub-Categories
  return (
    <Box sx={{ p: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => setActiveTab("overview")}
        sx={{ color: PRIMARY_COLOR, mb: 2, fontWeight: 'bold' }}
      >
        Back to Modules
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR, textTransform: 'capitalize' }}>
        {activeTab} Courses
      </Typography>

      <Grid container spacing={3}>
        {activeTab === "ongoing" && (
          <>
            <CourseCard
              name="React Fundamentals"
              category="Technical"
              instructor="Meta (Coursera)"
              progress={72}
              status="Ongoing"
              action="Continue Learning"
            />
            <CourseCard
              name="Problem Solving with DSA"
              category="Technical"
              instructor="Udemy"
              progress={45}
              status="Ongoing"
              action="Continue Learning"
            />
          </>
        )}

        {activeTab === "completed" && (
          <CourseCard
            name="Communication Skills"
            category="Soft Skill"
            instructor="LinkedIn Learning"
            progress={100}
            status="Completed"
            action="View Certificate"
            completed
          />
        )}

        {activeTab === "rejected" && (
          <Grid item xs={12}>
            <Card sx={{ p: 3, border: "1px solid #ffcdd2", bgcolor: "#ffebee" }}>
              <Typography variant="h6" color="error">System Design Advanced</Typography>
              <Typography variant="body2">Status: Rejected (Incomplete Prerequisites)</Typography>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

/* ================= SKILL DEVELOPMENT COMPONENT ================= */

function SkillDevelopment() {
  const [activeTab, setActiveTab] = useState("overview");

  // VIEW 1: The Category Overview
  if (activeTab === "overview") {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR }}>
          Skill Development
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={5}>
          Track your technical and soft skill competencies
        </Typography>

        <Grid container spacing={5}>
          <SummaryCard
            title="Technical Skills"
            value="2"
            onClick={() => setActiveTab("technical")}
            clickable
          />
          <SummaryCard
            title="Soft Skills"
            value="3"
            onClick={() => setActiveTab("soft-skill")}
            clickable
          />
        </Grid>
        <Box sx={{ mt: 6, p: 4, bgcolor: 'rgba(26, 61, 53, 0.05)', borderRadius: 4, border: '1px dashed #1a3d35' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h5" fontWeight="bold" color={PRIMARY_COLOR}>
                Daily Learning Tip 💡
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                "Consistent practice is the key to mastering {activeTab === "technical" ? "Technical" : "Soft"} skills.
                Spend at least 30 minutes today reviewing your latest module to maintain your streak!"
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'right' }}>
              <Button variant="contained" sx={{ bgcolor: PRIMARY_COLOR }}>Set Daily Reminder</Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    );
  }

  // VIEW 2: The Specific Skill Progress (After clicking a card)
  return (
    <Box sx={{ p: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => setActiveTab("overview")}
        sx={{ color: PRIMARY_COLOR, mb: 4, fontWeight: 'bold' }}
      >
        Back to Skills
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR }}>
        {activeTab === "technical" ? "🚀 Technical Skills" : "🤝 Soft Skills"}
      </Typography>

      <Grid container spacing={4}>
        {activeTab === "technical" ? (
          <>
            <SkillCard name="Python Programming" level="Advanced" progress={90} type="Technical" />
            <SkillCard name="Data Visualization" level="Intermediate" progress={65} type="Technical" />
          </>
        ) : (
          <>
            <SkillCard name="Communication" level="Intermediate" progress={75} type="Soft Skill" />
            <SkillCard name="Leadership" level="Beginner" progress={40} type="Soft Skill" />
            <SkillCard name="Problem Solving" level="Advanced" progress={85} type="Soft Skill" />
          </>
        )}
      </Grid>
    </Box>
  );
}

/* ================= CERTIFICATIONS COMPONENT ================= */

function Certifications() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock Data with Status
  const allCertificates = [
    { title: "Google Data Analytics Professional", org: "Google", date: "Jan 2026", progress: 100, type: "Professional", status: "earned" },
    { title: "Advanced React Patterns", org: "Meta", date: "Dec 2025", progress: 100, type: "Technical", status: "earned" },
    { title: "AWS Cloud Practitioner", org: "Amazon", date: "Feb 2026", progress: 65, type: "Cloud", status: "pending" },
    { title: "UI/UX Design Specialist", org: "Adobe", date: "Mar 2026", progress: 100, type: "Design", status: "verified" },
  ];

  // Logic to filter cards based on which summary card was clicked
  const filteredCerts = allCertificates.filter(cert => {
    if (activeTab === "earned") return true; // Show all for "Total Earned"
    if (activeTab === "pending") return cert.status === "pending"; // Only show in-progress
    if (activeTab === "verified") return cert.status === "verified"; // Only show verified
    return false;
  });

  if (activeTab === "overview") {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR }}>
          Certifications
        </Typography>
        <Grid container spacing={4}>
          <SummaryCard title="Total Earned" value="12" onClick={() => setActiveTab("earned")} clickable />
          <SummaryCard title="In Progress" value="03" onClick={() => setActiveTab("pending")} clickable />
          <SummaryCard title="Verified" value="09" onClick={() => setActiveTab("verified")} clickable />
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => setActiveTab("overview")}
        sx={{ color: PRIMARY_COLOR, mb: 4, fontWeight: 'bold' }}
      >
        BACK TO PORTFOLIO
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR, textTransform: 'capitalize' }}>
        {activeTab.replace("-", " ")} Portfolio
      </Typography>

      <Grid container spacing={3}>
        {filteredCerts.length > 0 ? (
          filteredCerts.map((cert, index) => (
            <CertificateCard
              key={index}
              title={cert.title}
              org={cert.org}
              date={cert.date}
              progress={cert.progress}
              type={cert.type}
            />
          ))
        ) : (
          <Typography sx={{ p: 3, color: "text.secondary" }}>No certificates found in this category.</Typography>
        )}
      </Grid>
    </Box>
  );
}

/* ================= WEBINARS COMPONENT ================= */

function Webinars() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock Data for Webinars
  const allWebinars = [
    { title: "AI Strategy 2026", speaker: "Dr. Aris", date: "Jan 20, 2026", type: "Live", progress: 0, status: "upcoming" },
    { title: "React Server Components", speaker: "Dan A.", date: "Feb 05, 2026", type: "Workshop", progress: 0, status: "upcoming" },
    { title: "Node.js Performance", speaker: "Ryan D.", date: "Dec 15, 2025", type: "Recording", progress: 100, status: "completed" },
    { title: "UI Design Systems", speaker: "Sarah J.", date: "Nov 10, 2025", type: "Archive", progress: 100, status: "completed" },
    { title: "Database Scaling", speaker: "Jeff B.", date: "Oct 22, 2025", type: "Recording", progress: 45, status: "inprogress" }
  ];

  // LOGIC: Filter based on your specific requirements
  const filteredWebinars = allWebinars.filter(web => {
    if (activeTab === "upcoming") return web.status === "upcoming";
    if (activeTab === "attended") return web.status === "completed"; // Only Completed
    if (activeTab === "history") return web.status === "completed" || web.status === "inprogress"; // Both
    return false;
  });

  if (activeTab === "overview") {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR }}>
          Webinars & Events
        </Typography>
        <Grid container spacing={4}>
          <SummaryCard 
            title="Upcoming Sessions" 
            value="02" 
            percentage="20" 
            onClick={() => setActiveTab("upcoming")} 
            clickable 
          />
          <SummaryCard 
            title="Attended" 
            value="14" 
            percentage="100" 
            onClick={() => setActiveTab("attended")} 
            clickable 
          />
          <SummaryCard 
            title="Recorded Sessions & History" 
            value="28" 
            percentage="85" 
            onClick={() => setActiveTab("history")} 
            clickable 
          />
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => setActiveTab("overview")}
        sx={{ color: PRIMARY_COLOR, mb: 4, fontWeight: 'bold' }}
      >
        BACK TO OVERVIEW
      </Button>
      
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR, textTransform: 'capitalize' }}>
        {activeTab === "history" ? "Recorded Sessions & History" : `${activeTab} Sessions`}
      </Typography>

      <Grid container spacing={3}>
        {filteredWebinars.map((web, index) => (
          <WebinarCard 
            key={index}
            title={web.title}
            speaker={web.speaker}
            date={web.date}
            type={web.type}
            progress={web.progress}
          />
        ))}
      </Grid>
    </Box>
  );
}

/* ================= LEARNING PATH COMPONENT ================= */

function LearningPath() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: PRIMARY_COLOR }}>
        Learning Paths
      </Typography>
      <Typography color="text.secondary" mb={4}>
        Structured roadmaps to help you achieve your career goals.
      </Typography>

      <Grid container spacing={3} mb={5}>
        <SummaryCard title="Active Paths" value="02" />
        <SummaryCard title="Steps Completed" value="12" />
        <SummaryCard title="Next Milestone" value="Capstone" />
      </Grid>

      <Typography variant="h6" fontWeight="bold" mb={3} sx={{ color: PRIMARY_COLOR }}>
        Select Your Career Goal
      </Typography>

      <Grid container spacing={3}>
        <PathCard
          title="Web Developer"
          type="Full Stack"
          progress={75}
          currentStep="Advanced React & Node.js"
          nextStep="System Design Architecture"
        />
        <PathCard
          title="Data Scientist"
          type="Analytics"
          progress={40}
          currentStep="Statistical Modeling"
          nextStep="Machine Learning Basics"
        />
        <PathCard
          title="AI Engineer"
          type="Machine Learning"
          progress={15}
          currentStep="Foundation: Linear Algebra"
          nextStep="Neural Networks"
        />
        <PathCard
          title="Entrepreneur"
          type="Business"
          progress={0}
          currentStep="Market Research"
          nextStep="Business Model Canvas"
        />
      </Grid>
    </Box>
  );
}

/* ================= REUSABLE UI COMPONENTS ================= */

const SummaryCard = ({ title, value, onClick }) => (
  <Grid item xs={12} md={4}>
    <Card sx={{ borderRadius: 4, border: `1px solid ${PRIMARY_COLOR}20`, minHeight: "300px", display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box sx={{ p: 1.5, bgcolor: PRIMARY_COLOR, textAlign: 'center' }}>
        <Typography variant="caption" fontWeight="bold" color="white" sx={{ letterSpacing: 1.5 }}>{title.toUpperCase()}</Typography>
      </Box>
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <EmojiEvents sx={{ fontSize: 50, color: PRIMARY_COLOR, mb: 1 }} />
        <Typography variant="h2" fontWeight="bold" sx={{ color: PRIMARY_COLOR }}>{value}</Typography>
      </Box>
      <Box sx={{ p: 2 }}>
        <Button variant="contained" onClick={onClick} fullWidth sx={{ bgcolor: PRIMARY_COLOR, borderRadius: 2, fontWeight: 'bold' }}>View All Modules</Button>
      </Box>
    </Card>
  </Grid>
);
const CourseCard = ({
  name,
  category,
  instructor,
  progress,
  status,
  action,
  completed
}) => (
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid #e0e0e0",
        boxShadow: "none",
        bgcolor: "white",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
          borderColor: PRIMARY_COLOR
        }
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="caption" sx={{ fontWeight: "bold", color: PRIMARY_COLOR, textTransform: "uppercase" }}>
            {category}
          </Typography>
          <Chip
            label={status}
            size="small"
            variant={completed ? "filled" : "outlined"}
            sx={{
              fontWeight: "bold",
              fontSize: "11px",
              bgcolor: completed ? PRIMARY_COLOR : "transparent",
              color: completed ? "white" : PRIMARY_COLOR,
              borderColor: PRIMARY_COLOR
            }}
          />
        </Stack>

        <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: "#333" }}>
          {name}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          {instructor}
        </Typography>

        <Box sx={{ mb: 3 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 5,
              bgcolor: "#f0f0f0",
              "& .MuiLinearProgress-bar": {
                borderRadius: 5,
                background: `linear-gradient(90deg, #1a3d35 30%, #4caf50 100%)`,
              }
            }}
          />
          <Typography variant="caption" sx={{ display: 'block', mt: 1, fontWeight: "600", textAlign: "right", color: PRIMARY_COLOR }}>
            {progress}% Completed
          </Typography>
        </Box>

        <Button
          variant="contained"
          fullWidth
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: "bold",
            bgcolor: PRIMARY_COLOR,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#122b25",
              boxShadow: "none"
            }
          }}
        >
          {action}
        </Button>
      </CardContent>
    </Card>
  </Grid>
);

const SkillCard = ({ name, level, progress, type }) => (
  <Grid item xs={12} sm={6} md={4}>
    <Card sx={{
      borderRadius: 4,
      border: `1px solid ${PRIMARY_COLOR}20`,
      minHeight: "300px",
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* TOP: Topic & Level (Dark Color) */}
      <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: PRIMARY_COLOR }}>
        <Typography variant="caption" fontWeight="800" color="white">
          {type.toUpperCase()}
        </Typography>
        <Chip
          label={level}
          size="small"
          sx={{ height: 20, fontSize: '0.65rem', fontWeight: 'bold', color: 'white', borderColor: 'rgba(255,255,255,0.5)', variant: 'outlined' }}
        />
      </Box>

      {/* MIDDLE: Content */}
      <Box sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <School sx={{ fontSize: 35, color: PRIMARY_COLOR, mb: 1 }} />
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>{name}</Typography>
        <Box sx={{ width: '100%' }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ height: 8, borderRadius: 4, bgcolor: "#f0f0f0", "& .MuiLinearProgress-bar": { bgcolor: PRIMARY_COLOR } }}
          />
          <Stack direction="row" justifyContent="space-between" mt={1}>
            <Typography variant="caption" color="text.secondary">Proficiency</Typography>
            <Typography variant="caption" fontWeight="bold" color={PRIMARY_COLOR}>{progress}%</Typography>
          </Stack>
        </Box>
      </Box>

      {/* BOTTOM: Action Button */}
      <Box sx={{ p: 2 }}>
        <Button
          variant="outlined"
          fullWidth
          sx={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR, fontWeight: 'bold', textTransform: 'none', borderRadius: 2 }}
        >
          Resume Learning
        </Button>
      </Box>
    </Card>
  </Grid>
);
const CertificateCard = ({ title, org, progress, type, date }) => (
  <Grid item xs={12} sm={6} md={4}>
    <Card sx={{ borderRadius: 4, border: `1px solid ${PRIMARY_COLOR}20`, minHeight: "320px", display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: PRIMARY_COLOR }}>
        <Typography variant="caption" fontWeight="800" color="white">{type.toUpperCase()}</Typography>
        <Chip label={progress === 100 ? "VERIFIED" : "PENDING"} size="small" sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} variant="outlined" />
      </Box>
      <Box sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <EmojiEvents sx={{ fontSize: 40, color: PRIMARY_COLOR, mb: 1 }} />
        <Typography variant="subtitle1" fontWeight="bold" sx={{ color: "#333", mb: 1 }}>{title}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>{org} • {date}</Typography>
        <Box sx={{ width: '100%' }}>
          <LinearProgress variant="determinate" value={progress} sx={{ height: 8, borderRadius: 4, bgcolor: "#eee", "& .MuiLinearProgress-bar": { bgcolor: PRIMARY_COLOR } }} />
        </Box>
      </Box>
      <Box sx={{ borderTop: "1px solid #f0f0f0", bgcolor: 'rgba(0,0,0,0.02)' }}>
        <Stack direction="row" justifyContent="space-evenly" sx={{ py: 1 }}>
          <Button size="small" sx={{ color: PRIMARY_COLOR }}>View</Button>
          <Button size="small" sx={{ color: PRIMARY_COLOR }}>Download</Button>
          <Button size="small" sx={{ color: PRIMARY_COLOR }}>Share</Button>
        </Stack>
      </Box>
    </Card>
  </Grid>
);
const WebinarCard = ({ title, speaker, date, type, progress }) => {
  const isUpcoming = progress === 0;
  const isCompleted = progress === 100;

  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card sx={{ 
        borderRadius: 4, 
        border: `1px solid ${PRIMARY_COLOR}20`, 
        minHeight: "340px", 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* TOP: Dark Topic Header */}
        <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: PRIMARY_COLOR }}>
          <Typography variant="caption" fontWeight="800" color="white">
            {type.toUpperCase()}
          </Typography>
          <Chip 
            label={isUpcoming ? "UPCOMING" : isCompleted ? "COMPLETED" : "IN PROGRESS"} 
            size="small" 
            sx={{ 
              height: 20, 
              fontSize: '0.6rem', 
              fontWeight: 'bold', 
              color: 'white', 
              borderColor: 'rgba(255,255,255,0.5)' 
            }} 
            variant="outlined"
          />
        </Box>

        {/* MIDDLE: Icon & Content */}
        <Box sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <Campaign sx={{ fontSize: 40, color: PRIMARY_COLOR, mb: 1 }} />
          
          <Typography variant="subtitle1" fontWeight="bold" sx={{ color: "#333", lineHeight: 1.2, mb: 0.5 }}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            {speaker} • {date}
          </Typography>

          {/* Only show progress bar if it's NOT an upcoming session */}
          {!isUpcoming && (
            <Box sx={{ width: '100%', mt: 'auto' }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ height: 8, borderRadius: 4, bgcolor: "#f0f0f0", "& .MuiLinearProgress-bar": { bgcolor: PRIMARY_COLOR } }}
              />
              <Typography variant="caption" fontWeight="bold" sx={{ mt: 0.5, display: 'block', textAlign: 'right', color: PRIMARY_COLOR }}>
                {progress}%
              </Typography>
            </Box>
          )}
        </Box>

        {/* BOTTOM: Conditional Action Area */}
        <Box sx={{ borderTop: "1px solid #f0f0f0", bgcolor: 'rgba(0,0,0,0.02)', p: isUpcoming ? 2 : 0 }}>
          {isUpcoming ? (
            /* Register Button for Upcoming */
            <Button 
              variant="contained" 
              fullWidth 
              sx={{ 
                bgcolor: PRIMARY_COLOR, 
                fontWeight: 'bold', 
                textTransform: 'none', 
                borderRadius: 2,
                "&:hover": { bgcolor: "#122b25" }
              }}
            >
              Register Now
            </Button>
          ) : (
            /* View Actions for Attended/History */
            <Stack direction="row" justifyContent="space-evenly" sx={{ py: 1 }}>
              <Button size="small" sx={{ color: '#666', textTransform: 'none', fontWeight: 'bold' }}>View</Button>
              <Button size="small" sx={{ color: '#666', textTransform: 'none', fontWeight: 'bold' }}>Watch</Button>
              <Button size="small" sx={{ color: '#666', textTransform: 'none', fontWeight: 'bold' }}>Share</Button>
            </Stack>
          )}
        </Box>
      </Card>
    </Grid>
  );
};

const PathCard = ({ title, type, progress, currentStep, nextStep }) => {
  const isStarted = progress > 0;

  return (
    <Grid item xs={12} md={6} lg={4} sx={{ display: 'flex' }}>
      <Card
        sx={{
          borderRadius: 4,
          transition: "all 0.3s ease-in-out",
          cursor: "pointer",
          bgcolor: "white",
          width: '100%',
          border: "1px solid #e0e0e0",
          display: 'flex',
          flexDirection: 'column',
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0px 12px 30px rgba(0,0,0,0.08)",
            borderColor: PRIMARY_COLOR
          }
        }}
      >
        <CardContent sx={{ flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="overline" sx={{ color: PRIMARY_COLOR, fontWeight: "800", letterSpacing: 1 }}>
              {type}
            </Typography>
            <Chip
              label={progress === 100 ? "Completed" : isStarted ? "In Progress" : "Not Started"}
              size="small"
              sx={{
                fontSize: "10px",
                fontWeight: "bold",
                bgcolor: isStarted ? `${PRIMARY_COLOR}15` : "#f5f5f5",
                color: isStarted ? PRIMARY_COLOR : "#666"
              }}
            />
          </Stack>

          <Typography variant="h6" fontWeight="bold" mb={2}>
            {title}
          </Typography>

          <Box mb={2}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block">
              CURRENT STEP:
            </Typography>
            <Typography variant="body2" sx={{ color: "#333", fontWeight: "500" }}>
              {currentStep}
            </Typography>
          </Box>

          <Box mb={3}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block">
              NEXT MILESTONE:
            </Typography>
            <Typography variant="body2" sx={{ color: "#333", fontWeight: "500" }}>
              {nextStep}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 'auto' }}>
            <Box sx={{ width: '100%' }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: "#f0f0f0",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 5,
                    background: `linear-gradient(90deg, #1a3d35 30%, #4caf50 100%)`,
                  }
                }}
              />
            </Box>
            <Typography variant="body2" fontWeight="bold" color="text.primary">
              {progress}%
            </Typography>
          </Box>
        </CardContent>

        <Box sx={{ p: 2, pt: 0, borderTop: "1px solid #f9f9f9" }}>
          <Button
            variant={isStarted ? "contained" : "outlined"}
            fullWidth
            size="small"
            sx={{
              mt: 1.5,
              textTransform: "none",
              fontWeight: "bold",
              bgcolor: isStarted ? PRIMARY_COLOR : "transparent",
              color: isStarted ? "white" : PRIMARY_COLOR,
              borderColor: PRIMARY_COLOR,
              "&:hover": {
                bgcolor: isStarted ? "#122b25" : `${PRIMARY_COLOR}05`,
                borderColor: PRIMARY_COLOR
              }
            }}
          >
            {isStarted ? "Continue Roadmap" : "Start Learning Path"}
          </Button>
        </Box>
      </Card>
    </Grid>
  );
};