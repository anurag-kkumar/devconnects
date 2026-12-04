
import React, { useState } from 'react';

import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  MenuItem,
  IconButton,
  LinearProgress,
  Divider,
  Stack
} from '@mui/material';

import {
  Add,
  Delete,
  ArrowBack,
  ArrowForward,
  CloudUpload
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import { updateUser } from '../../APIs/User';

// --------------------------------------------------
// STEPS
// --------------------------------------------------

const steps = [
  'Basic Information',
  'Technical Skills',
  'Coding Profiles',
  'Projects & Experience',
  'Collaboration Preferences',
  'Achievements & Education'
];

const initialProfile = {
  name: '',
  email: '',
  username: '',
  bio: '',
  location: '',
  degree: '',

  primaryRole: '',
  techSkills: '',
  programmingLanguages: '',
  frameworks: '',
  tools: '',
  experienceLevel: '',

  github: '',
  linkedin: '',
  leetcode: '',
  codeforces: '',
  portfolio: '',
  otherProfiles: '',

  projects: [
    {
      title: '',
      description: '',
      technologies: '',
      projectUrl: ''
    }
  ],

  experience: '',

  lookingFor: '',
  preferredRoles: '',
  collaborationInterests: '',
  availability: '',
  collaborationType: '',

  college: '',
  graduationYear: '',
  certifications: '',
  achievements: ''
};

// --------------------------------------------------
// REUSABLE INPUT COMPONENTS
// --------------------------------------------------

const FormInput = ({
  label,
  name,
  value,
  onChange,
  ...props
}) => (
  <TextField
    fullWidth
    label={label}
    name={name}
    value={value ?? ''}
    onChange={onChange}
    variant="outlined"
    margin="normal"
    {...props}
    sx={{
      '& .MuiOutlinedInput-root': {
        borderRadius: '12px'
      },
      ...props.sx
    }}
  />
);

const FormSelect = ({
  label,
  name,
  value,
  onChange,
  options
}) => (
  <TextField
    select
    fullWidth
    label={label}
    name={name}
    value={value ?? ''}
    onChange={onChange}
    margin="normal"
    sx={{
      '& .MuiOutlinedInput-root': {
        borderRadius: '12px'
      }
    }}
  >
    {options.map(option => (
      <MenuItem key={option} value={option}>
        {option}
      </MenuItem>
    ))}
  </TextField>
);

// --------------------------------------------------
// STEP 1: BASIC INFORMATION
// --------------------------------------------------

const BasicInformation = ({ profile, handleChange }) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Let's get to know you
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Tell the DevConnect community a little about yourself.
    </Typography>

    <FormInput
      label="Full Name *"
      name="name"
      value={profile.name}
      onChange={handleChange}
      required
    />

    <FormInput
      label="Email Address *"
      name="email"
      type="email"
      value={profile.email}
      onChange={handleChange}
      required
    />

    <FormInput
      label="Username"
      name="username"
      value={profile.username}
      onChange={handleChange}
      placeholder="e.g. anurag_dev"
    />

    <FormInput
      label="Location"
      name="location"
      value={profile.location}
      onChange={handleChange}
      placeholder="e.g. New Delhi, India"
    />

    <FormInput
      label="Degree"
      name="degree"
      value={profile.degree}
      onChange={handleChange}
      placeholder="e.g. B.Tech Computer Science"
    />

    <FormInput
      label="Short Bio"
      name="bio"
      value={profile.bio}
      onChange={handleChange}
      multiline
      rows={4}
      placeholder="Tell other developers about yourself..."
    />
  </>
);

// --------------------------------------------------
// STEP 2: TECHNICAL SKILLS
// --------------------------------------------------

const TechnicalSkills = ({ profile, handleChange }) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Showcase your technical skills
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Help developers discover your technical expertise.
    </Typography>

    <FormSelect
      label="Primary Developer Role"
      name="primaryRole"
      value={profile.primaryRole}
      onChange={handleChange}
      options={[
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'Mobile App Developer',
        'AI / ML Engineer',
        'Data Scientist',
        'DevOps Engineer',
        'UI/UX Designer',
        'Cybersecurity Engineer',
        'Other'
      ]}
    />

    <FormInput
      label="Programming Languages"
      name="programmingLanguages"
      value={profile.programmingLanguages}
      onChange={handleChange}
      placeholder="Java, JavaScript, Python, C++"
      helperText="Separate multiple skills using commas."
    />

    <FormInput
      label="Frameworks & Libraries"
      name="frameworks"
      value={profile.frameworks}
      onChange={handleChange}
      placeholder="React, Node.js, Express, Django"
    />

    <FormInput
      label="Tools & Technologies"
      name="tools"
      value={profile.tools}
      onChange={handleChange}
      placeholder="Git, Docker, AWS, MongoDB"
    />

    <FormInput
      label="Additional Technical Skills"
      name="techSkills"
      value={profile.techSkills}
      onChange={handleChange}
      placeholder="DSA, REST APIs, System Design"
    />

    <FormSelect
      label="Experience Level"
      name="experienceLevel"
      value={profile.experienceLevel}
      onChange={handleChange}
      options={[
        'Beginner',
        'Intermediate',
        'Advanced',
        'Expert'
      ]}
    />
  </>
);

// --------------------------------------------------
// STEP 3: CODING PROFILES
// --------------------------------------------------

const CodingProfiles = ({ profile, handleChange }) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Connect your developer profiles
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Let others explore your coding journey and work.
    </Typography>

    <FormInput
      label="GitHub Profile URL"
      name="github"
      value={profile.github}
      onChange={handleChange}
      placeholder="https://github.com/username"
    />

    <FormInput
      label="LinkedIn Profile URL"
      name="linkedin"
      value={profile.linkedin}
      onChange={handleChange}
      placeholder="https://linkedin.com/in/username"
    />

    <FormInput
      label="LeetCode Profile URL"
      name="leetcode"
      value={profile.leetcode}
      onChange={handleChange}
      placeholder="https://leetcode.com/u/username"
    />

    <FormInput
      label="Codeforces Profile URL"
      name="codeforces"
      value={profile.codeforces}
      onChange={handleChange}
      placeholder="https://codeforces.com/profile/username"
    />

    <FormInput
      label="Portfolio Website"
      name="portfolio"
      value={profile.portfolio}
      onChange={handleChange}
      placeholder="https://yourportfolio.com"
    />

    <FormInput
      label="Other Developer Profiles"
      name="otherProfiles"
      value={profile.otherProfiles}
      onChange={handleChange}
      placeholder="HackerRank, GeeksforGeeks, Kaggle"
    />
  </>
);

// --------------------------------------------------
// STEP 4: PROJECTS & EXPERIENCE
// --------------------------------------------------

const ProjectsExperience = ({
  profile,
  handleProjectChange,
  addProject,
  removeProject,
  handleChange
}) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Show what you have built
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Add your personal projects, open-source work and experience.
    </Typography>

    {profile.projects.map((project, index) => (
      <Paper
        key={index}
        variant="outlined"
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 3,
          background: '#FCFCFC'
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography fontWeight={700}>
            Project {index + 1}
          </Typography>

          {profile.projects.length > 1 && (
            <IconButton
              color="error"
              onClick={() => removeProject(index)}
            >
              <Delete />
            </IconButton>
          )}
        </Stack>

        <TextField
          fullWidth
          label="Project Name"
          value={project.title}
          onChange={e =>
            handleProjectChange(index, 'title', e.target.value)
          }
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Project Description"
          multiline
          rows={3}
          value={project.description}
          onChange={e =>
            handleProjectChange(index, 'description', e.target.value)
          }
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Technologies Used"
          value={project.technologies}
          onChange={e =>
            handleProjectChange(index, 'technologies', e.target.value)
          }
          placeholder="React, Node.js, MongoDB"
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Project URL"
          value={project.projectUrl}
          onChange={e =>
            handleProjectChange(index, 'projectUrl', e.target.value)
          }
          placeholder="GitHub or live demo URL"
        />
      </Paper>
    ))}

    <Button
      startIcon={<Add />}
      variant="outlined"
      onClick={addProject}
      sx={{
        mb: 3,
        borderRadius: 2,
        textTransform: 'none'
      }}
    >
      Add Another Project
    </Button>

    <FormInput
      label="Work / Internship Experience"
      name="experience"
      value={profile.experience}
      onChange={handleChange}
      multiline
      rows={4}
      placeholder="Describe internships, freelance work or open-source contributions..."
    />
  </>
);

// --------------------------------------------------
// STEP 5: COLLABORATION PREFERENCES
// --------------------------------------------------

const CollaborationPreferences = ({ profile, handleChange }) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Find your perfect collaborators
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Tell us what kind of developers and opportunities you are looking for.
    </Typography>

    <FormInput
      label="What are you looking for?"
      name="lookingFor"
      value={profile.lookingFor}
      onChange={handleChange}
      placeholder="Hackathons, projects, open source, learning..."
    />

    <FormInput
      label="Preferred Teammate Roles"
      name="preferredRoles"
      value={profile.preferredRoles}
      onChange={handleChange}
      placeholder="Frontend, Backend, UI/UX, AI/ML..."
    />

    <FormInput
      label="Areas of Interest"
      name="collaborationInterests"
      value={profile.collaborationInterests}
      onChange={handleChange}
      placeholder="Web Development, AI, Competitive Programming..."
    />

    <FormSelect
      label="Availability"
      name="availability"
      value={profile.availability}
      onChange={handleChange}
      options={[
        'Weekdays',
        'Weekends',
        'Flexible',
        'Full-time',
        'Part-time'
      ]}
    />

    <FormSelect
      label="Preferred Collaboration Type"
      name="collaborationType"
      value={profile.collaborationType}
      onChange={handleChange}
      options={[
        'Remote',
        'In-person',
        'Hybrid',
        'No Preference'
      ]}
    />
  </>
);

// --------------------------------------------------
// STEP 6: ACHIEVEMENTS & EDUCATION
// --------------------------------------------------

const AchievementsEducation = ({
  profile,
  handleChange,
  resume,
  handleResume,
  clearResume
}) => (
  <>
    <Typography variant="h5" fontWeight={800} mb={1}>
      Your achievements matter
    </Typography>

    <Typography color="text.secondary" mb={3}>
      Share your educational background and accomplishments.
    </Typography>

    <FormInput
      label="College / University"
      name="college"
      value={profile.college}
      onChange={handleChange}
    />

    <FormInput
      label="Graduation Year"
      name="graduationYear"
      value={profile.graduationYear}
      onChange={handleChange}
      placeholder="e.g. 2027"
    />

    <FormInput
      label="Certifications"
      name="certifications"
      value={profile.certifications}
      onChange={handleChange}
      multiline
      rows={3}
      placeholder="AWS, Google Cloud, Meta certifications..."
    />

    <FormInput
      label="Achievements"
      name="achievements"
      value={profile.achievements}
      onChange={handleChange}
      multiline
      rows={4}
      placeholder="Hackathon wins, coding achievements, awards..."
    />

    <Divider sx={{ my: 3 }} />

    <Typography fontWeight={700} mb={1}>
      Upload Resume (Optional)
    </Typography>

    <Button
      component="label"
      variant="outlined"
      startIcon={<CloudUpload />}
      fullWidth
      sx={{
        py: 2,
        borderRadius: 2,
        textTransform: 'none'
      }}
    >
      Upload PDF Resume

      <input
        type="file"
        hidden
        accept=".pdf,application/pdf"
        onChange={handleResume}
      />
    </Button>

    {resume && (
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        mt={2}
      >
        <Typography variant="body2">
          {resume.name}
        </Typography>

        <IconButton color="error" onClick={clearResume}>
          <Delete />
        </IconButton>
      </Stack>
    )}
  </>
);

// ==================================================
// MAIN PROFILE FORM
// ==================================================

const ProfileForm = () => {
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [profile, setProfile] = useState(initialProfile);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle normal inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle project inputs
  const handleProjectChange = (index, field, value) => {
    setProfile(prev => ({
      ...prev,
      projects: prev.projects.map((project, i) =>
        i === index
          ? { ...project, [field]: value }
          : project
      )
    }));
  };

  // Add project
  const addProject = () => {
    setProfile(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          title: '',
          description: '',
          technologies: '',
          projectUrl: ''
        }
      ]
    }));
  };

  // Remove project
  const removeProject = (index) => {
    setProfile(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  // Resume validation
  const handleResume = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (
      file.type !== 'application/pdf' ||
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      alert('Please upload a PDF file only');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Resume must be smaller than 5 MB');
      e.target.value = '';
      return;
    }

    setResume(file);
    e.target.value = '';
  };

  // Clear resume
  const clearResume = () => {
    setResume(null);
  };

  // Next step
  const nextStep = () => {
    if (activeStep === 0) {
      if (!profile.name.trim() || !profile.email.trim()) {
        alert('Name and email are required');
        return;
      }
    }

    setActiveStep(prev => prev + 1);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Previous step
  const previousStep = () => {
    setActiveStep(prev => Math.max(prev - 1, 0));

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // --------------------------------------------------
  // SUBMIT PROFILE AND REDIRECT TO HOME
  // --------------------------------------------------

  const handleSubmit = async () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      alert('Name and email are required');
      setActiveStep(0);
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first');
      navigate('/login');
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(profile).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (
          typeof value === 'string' &&
          value.trim()
        ) {
          formData.append(key, value.trim());
        }
      });

      // Attach resume if uploaded
      if (resume) {
        formData.append('resume', resume);
      }

      // API call
      const response = await updateUser(formData);

      console.log('Profile updated successfully:', response.data);

      // Success message
      alert('Profile created successfully! Welcome to DevConnect.');

      // Redirect to Home page ONLY after successful API response
      navigate('/', { replace: true });

    } catch (error) {
      console.error('Profile update failed:', error);

      alert(
        error.response?.data?.message ||
        'Unable to update profile. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  // Render current step
  const renderStep = () => {
    const commonProps = {
      profile,
      handleChange
    };

    switch (activeStep) {
      case 0:
        return <BasicInformation {...commonProps} />;

      case 1:
        return <TechnicalSkills {...commonProps} />;

      case 2:
        return <CodingProfiles {...commonProps} />;

      case 3:
        return (
          <ProjectsExperience
            {...commonProps}
            handleProjectChange={handleProjectChange}
            addProject={addProject}
            removeProject={removeProject}
          />
        );

      case 4:
        return <CollaborationPreferences {...commonProps} />;

      case 5:
        return (
          <AchievementsEducation
            {...commonProps}
            resume={resume}
            handleResume={handleResume}
            clearResume={clearResume}
          />
        );

      default:
        return null;
    }
  };

  const progress = ((activeStep + 1) / steps.length) * 100;

  // ==================================================
  // UI
  // ==================================================

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#F7F7F5',
        py: 5,
        px: 2
      }}
    >
      <Box sx={{ maxWidth: 850, mx: 'auto' }}>

        {/* HEADER */}

        <Box textAlign="center" mb={4}>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ color: '#202020' }}
          >
            Build Your Developer Profile
          </Typography>

          <Typography color="text.secondary" mt={1}>
            Set up your profile and connect with developers on DevConnect.
          </Typography>
        </Box>

        {/* PROGRESS */}

        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            mb={1}
          >
            <Typography fontWeight={700}>
              Profile Setup
            </Typography>

            <Typography color="text.secondary" variant="body2">
              Step {activeStep + 1} of {steps.length}
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 7,
              borderRadius: 5,
              backgroundColor: '#E5E5E5',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#E87942',
                borderRadius: 5
              }
            }}
          />

          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              mt: 4,

              '& .MuiStepLabel-label': {
                fontSize: {
                  xs: 9,
                  sm: 12
                }
              },

              '& .MuiStepIcon-root.Mui-active': {
                color: '#E87942'
              },

              '& .MuiStepIcon-root.Mui-completed': {
                color: '#E87942'
              }
            }}
          >
            {steps.map(step => (
              <Step key={step}>
                <StepLabel>
                  {step}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* FORM CONTENT */}

        <Paper
          elevation={0}
          sx={{
            p: {
              xs: 2.5,
              sm: 4
            },
            borderRadius: 3
          }}
        >
          {renderStep()}

          <Divider sx={{ my: 3 }} />

          {/* NAVIGATION */}

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={2}
          >
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              disabled={activeStep === 0 || loading}
              onClick={previousStep}
              sx={{
                borderRadius: 2,
                textTransform: 'none'
              }}
            >
              Back
            </Button>

            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={loading}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  backgroundColor: '#E87942',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#CF6532'
                  }
                }}
              >
                {loading ? 'Saving Profile...' : 'Complete Profile'}
              </Button>
            ) : (
              <Button
                variant="contained"
                endIcon={<ArrowForward />}
                onClick={nextStep}
                disabled={loading}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  backgroundColor: '#E87942',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#CF6532'
                  }
                }}
              >
                Continue
              </Button>
            )}
          </Stack>
        </Paper>

        {/* FOOTER */}

        <Typography
          textAlign="center"
          color="text.secondary"
          variant="body2"
          mt={3}
        >
          Your developer journey starts here.
          Build. Connect. Collaborate.
        </Typography>

      </Box>
    </Box>
  );
};

export default ProfileForm;
