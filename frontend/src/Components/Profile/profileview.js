
import React, { useState, useEffect } from 'react';

import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Paper,
  Chip,
  Divider,
  Avatar,
  Grid,
  Stack,
  Link,
  Alert
} from '@mui/material';

import {
  GitHub,
  LinkedIn,
  Language,
  Code,
  School,
  Work,
  EmojiEvents,
  Groups,
  LocationOn,
  Email,
  OpenInNew,
  Description
} from '@mui/icons-material';

import { getAllUsers } from '../../APIs/User';

// Reusable section component
const ProfileSection = ({ title, icon, children }) => (
  <Paper
    elevation={0}
    sx={{
      p: { xs: 2.5, sm: 3 },
      border: '1px solid #EAEAEA',
      borderRadius: 3,
      mb: 3,
      backgroundColor: '#fff'
    }}
  >
    <Stack direction="row" alignItems="center" spacing={1.5} mb={2.5}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          backgroundColor: '#FFF0E8',
          color: '#C65D32',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {icon}
      </Box>

      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
    </Stack>

    {children}
  </Paper>
);

// Reusable information field
const InfoField = ({ label, value }) => {
  if (!value) return null;

  return (
    <Box mb={2}>
      <Typography
        variant="caption"
        color="text.secondary"
        fontWeight={600}
      >
        {label}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: '#303030',
          mt: 0.4,
          overflowWrap: 'anywhere'
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

// Convert comma-separated strings or arrays into lists
const toArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);

  if (typeof value === 'string') {
    return value.split(',').map(item => item.trim()).filter(Boolean);
  }

  return [];
};

// Coding profile link
const SocialLink = ({ title, url, icon }) => {
  if (!url) return null;

  const validUrl = /^https?:\/\//i.test(url)
    ? url
    : `https://${url}`;

  return (
    <Button
      component="a"
      href={validUrl}
      target="_blank"
      rel="noopener noreferrer"
      variant="outlined"
      startIcon={icon}
      endIcon={<OpenInNew sx={{ fontSize: 15 }} />}
      sx={{
        borderRadius: 2,
        textTransform: 'none',
        color: '#333',
        borderColor: '#E5E5E5',
        '&:hover': {
          borderColor: '#C65D32',
          backgroundColor: '#FFF8F4'
        }
      }}
    >
      {title}
    </Button>
  );
};

const ProfileView = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const res = await getAllUsers();
        const curr = localStorage.getItem('email');

        const users = res.data.userList || [];

        const currentUser = users.find(
          user => user.email === curr
        );

        if (!currentUser) {
          setError('Profile not found. Please create your profile.');
          return;
        }

        setProfile(currentUser);

      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Unable to load your profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <CircularProgress sx={{ color: '#C65D32' }} />
      </Box>
    );
  }

  if (error || !profile) {
    return (
      <Box sx={{ maxWidth: 700, mx: 'auto', mt: 5, px: 2 }}>
        <Alert severity="info">
          {error || 'Profile not found.'}
        </Alert>
      </Box>
    );
  }

  const skills = toArray(profile.techSkills);
  const languages = toArray(profile.programmingLanguages);
  const frameworks = toArray(profile.frameworks);
  const tools = toArray(profile.tools);

  const projects = Array.isArray(profile.projects)
    ? profile.projects
    : [];

  const roles = toArray(profile.preferredRoles);
  const interests = toArray(profile.collaborationInterests);

  const achievements = toArray(profile.achievements);
  const certifications = toArray(profile.certifications);

  const profileLinks = [
    {
      title: 'GitHub',
      url: profile.github,
      icon: <GitHub />
    },
    {
      title: 'LinkedIn',
      url: profile.linkedin,
      icon: <LinkedIn />
    },
    {
      title: 'LeetCode',
      url: profile.leetcode,
      icon: <Code />
    },
    {
      title: 'Codeforces',
      url: profile.codeforces,
      icon: <Code />
    },
    {
      title: 'Portfolio',
      url: profile.portfolio,
      icon: <Language />
    }
  ];

  const avatarUrl = profile.profilePicture || profile.avatar;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#F7F7F5',
        py: 5,
        px: 2
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: 'auto' }}>

        {/* PROFILE HEADER */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            mb: 3,
            border: '1px solid #EAEAEA'
          }}
        >
          <Box
            sx={{
              height: 150,
              background: 'linear-gradient(120deg, #241C19, #87482F, #E87942)'
            }}
          />

          <Box sx={{ px: { xs: 2.5, sm: 4 }, pb: 4 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
              spacing={2}
              sx={{ mt: -6 }}
            >
              <Avatar
                src={avatarUrl || ''}
                alt={profile.name}
                sx={{
                  width: 115,
                  height: 115,
                  border: '5px solid white',
                  backgroundColor: '#E87942',
                  fontSize: 42,
                  fontWeight: 700
                }}
              >
                {profile.name?.charAt(0)?.toUpperCase()}
              </Avatar>

              <Box sx={{ flex: 1, pt: { xs: 0, sm: 6 } }}>
                <Typography variant="h4" fontWeight={800}>
                  {profile.name}
                </Typography>

                {profile.username && (
                  <Typography color="text.secondary">
                    @{profile.username}
                  </Typography>
                )}

                {profile.primaryRole && (
                  <Chip
                    label={profile.primaryRole}
                    sx={{
                      mt: 1,
                      backgroundColor: '#FFF0E8',
                      color: '#C65D32',
                      fontWeight: 700
                    }}
                  />
                )}
              </Box>
            </Stack>

            {profile.bio && (
              <Typography
                sx={{
                  mt: 3,
                  color: '#555',
                  lineHeight: 1.8
                }}
              >
                {profile.bio}
              </Typography>
            )}

            <Stack
              direction="row"
              flexWrap="wrap"
              gap={2}
              mt={2}
            >
              {profile.location && (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <LocationOn fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {profile.location}
                  </Typography>
                </Stack>
              )}

              {profile.email && (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Email fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {profile.email}
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Box>
        </Paper>

        {/* TECHNICAL SKILLS */}
        <ProfileSection
          title="Technical Skills"
          icon={<Code />}
        >
          <InfoField
            label="Experience Level"
            value={profile.experienceLevel}
          />

          {[
            ['Programming Languages', languages],
            ['Frameworks & Libraries', frameworks],
            ['Tools & Technologies', tools],
            ['Additional Skills', skills]
          ].map(([label, items]) => (
            items.length > 0 && (
              <Box key={label} mb={2}>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  mb={1.2}
                  color="#555"
                >
                  {label}
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {items.map((skill, index) => (
                    <Chip
                      key={`${skill}-${index}`}
                      label={skill}
                      variant="outlined"
                      sx={{
                        borderRadius: 2,
                        backgroundColor: '#F9F9F9'
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            )
          ))}
        </ProfileSection>

        {/* CODING PROFILES */}
        <ProfileSection
          title="Developer Profiles"
          icon={<GitHub />}
        >
          <Stack
            direction="row"
            flexWrap="wrap"
            gap={1.5}
          >
            {profileLinks.map(link => (
              <SocialLink
                key={link.title}
                {...link}
              />
            ))}
          </Stack>

          {!profileLinks.some(link => link.url) && (
            <Typography color="text.secondary">
              No developer profiles added yet.
            </Typography>
          )}

          {profile.otherProfiles && (
            <Box mt={3}>
              <InfoField
                label="Other Profiles"
                value={profile.otherProfiles}
              />
            </Box>
          )}
        </ProfileSection>

        {/* PROJECTS & EXPERIENCE */}
        <ProfileSection
          title="Projects & Experience"
          icon={<Work />}
        >
          {projects.length > 0 && projects.some(p => p.title || p.description) ? (
            <Stack spacing={2}>
              {projects.map((project, index) => (
                <Paper
                  key={index}
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    backgroundColor: '#FCFCFC'
                  }}
                >
                  <Typography variant="h6" fontWeight={700}>
                    {project.title || `Project ${index + 1}`}
                  </Typography>

                  {project.description && (
                    <Typography
                      color="text.secondary"
                      sx={{ mt: 1, lineHeight: 1.7 }}
                    >
                      {project.description}
                    </Typography>
                  )}

                  {project.technologies && (
                    <Stack
                      direction="row"
                      flexWrap="wrap"
                      gap={1}
                      mt={2}
                    >
                      {toArray(project.technologies).map((tech, i) => (
                        <Chip
                          key={i}
                          size="small"
                          label={tech}
                          sx={{ backgroundColor: '#FFF0E8' }}
                        />
                      ))}
                    </Stack>
                  )}

                  {project.projectUrl && (
                    <Button
                      href={
                        /^https?:\/\//i.test(project.projectUrl)
                          ? project.projectUrl
                          : `https://${project.projectUrl}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNew />}
                      sx={{ mt: 1, color: '#C65D32' }}
                    >
                      View Project
                    </Button>
                  )}
                </Paper>
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">
              No projects added yet.
            </Typography>
          )}

          {profile.experience && (
            <>
              <Divider sx={{ my: 3 }} />

              <Typography fontWeight={700} mb={1}>
                Work & Internship Experience
              </Typography>

              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {profile.experience}
              </Typography>
            </>
          )}
        </ProfileSection>

        {/* COLLABORATION PREFERENCES */}
        <ProfileSection
          title="Collaboration Preferences"
          icon={<Groups />}
        >
          <InfoField
            label="Looking For"
            value={profile.lookingFor}
          />

          <InfoField
            label="Availability"
            value={profile.availability}
          />

          <InfoField
            label="Preferred Collaboration"
            value={profile.collaborationType}
          />

          {[
            ['Preferred Teammate Roles', roles],
            ['Areas of Interest', interests]
          ].map(([label, items]) => (
            items.length > 0 && (
              <Box key={label} mb={2}>
                <Typography fontWeight={700} mb={1}>
                  {label}
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {items.map((item, index) => (
                    <Chip
                      key={index}
                      label={item}
                      sx={{
                        backgroundColor: '#EDF5F1',
                        color: '#28634B'
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            )
          ))}
        </ProfileSection>

        {/* EDUCATION */}
        <ProfileSection
          title="Education"
          icon={<School />}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <InfoField
                label="College / University"
                value={profile.college}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <InfoField
                label="Degree"
                value={profile.degree}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <InfoField
                label="Graduation Year"
                value={profile.graduationYear}
              />
            </Grid>
          </Grid>
        </ProfileSection>

        {/* ACHIEVEMENTS */}
        <ProfileSection
          title="Achievements & Certifications"
          icon={<EmojiEvents />}
        >
          {achievements.length > 0 && (
            <Box mb={3}>
              <Typography fontWeight={700} mb={1}>
                Achievements
              </Typography>

              {achievements.map((item, index) => (
                <Box key={index} mb={1}>
                  <Typography color="text.secondary">
                    🏆 {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          {certifications.length > 0 && (
            <Box>
              <Typography fontWeight={700} mb={1}>
                Certifications
              </Typography>

              {certifications.map((item, index) => (
                <Chip
                  key={index}
                  label={item}
                  sx={{ mr: 1, mb: 1 }}
                  variant="outlined"
                />
              ))}
            </Box>
          )}

          {achievements.length === 0 &&
            certifications.length === 0 && (
              <Typography color="text.secondary">
                No achievements or certifications added yet.
              </Typography>
            )}
        </ProfileSection>

        {/* RESUME */}
        <ProfileSection
          title="Resume"
          icon={<Description />}
        >
          {profile.resume ? (
            <Button
              variant="contained"
              component="a"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<Description />}
              sx={{
                backgroundColor: '#C65D32',
                borderRadius: 2,
                px: 3,
                '&:hover': {
                  backgroundColor: '#A94A26'
                }
              }}
            >
              View Resume
            </Button>
          ) : (
            <Typography color="text.secondary">
              No resume uploaded.
            </Typography>
          )}
        </ProfileSection>

        {/* FOOTER */}
        <Typography
          textAlign="center"
          color="text.secondary"
          variant="body2"
          sx={{ py: 2 }}
        >
          Building connections. Sharing knowledge. Growing together.
        </Typography>

      </Box>
    </Box>
  );
};

export default ProfileView;
