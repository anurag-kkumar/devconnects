
import React, { useState, useEffect, useMemo } from "react";

import {
  Typography,
  Button,
  TextField,
  Chip,
  CircularProgress,
  InputAdornment,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";

import {
  Search,
  Add,
  ArticleOutlined,
  Close,
  MenuBook,
  AutoStories,
  ArrowForward,
  EditNote,
} from "@mui/icons-material";

import { getAllBlogs, uploadBlog } from "../../APIs/blog";

const InsightsAndBlog = () => {
  const [blogPosts, setBlogPosts] = useState([]);

  // Blog form
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // UI states
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState("");

  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const categories = [
    "All",
    "Web Development",
    "Programming",
    "AI & ML",
    "Career",
    "Open Source",
    "Technology",
    "Other",
  ];

  // Notification helper
  const showNotification = (message, severity = "success") => {
    setNotification({
      open: true,
      message,
      severity,
    });
  };

  // Fetch blogs
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      // API returns res.data directly
      const response = await getAllBlogs();

      const blogs = response?.blogList || [];

      setBlogPosts(Array.isArray(blogs) ? blogs : []);
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setError("Unable to load blogs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Calculate reading time
  const getReadingTime = (text = "") => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  };

  // Search and category filtering
  const filteredBlogs = useMemo(() => {
    return blogPosts.filter((post) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        post.title,
        post.content,
        post.author,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(searchText)
        );

      // Your current backend does not require category.
      // Posts without category are displayed under Other.
      const postCategory = post.category || "Other";

      const matchesCategory =
        activeCategory === "All" ||
        postCategory === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [blogPosts, search, activeCategory]);

  // Publish blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !author.trim()) {
      showNotification("Please fill in all required fields.", "warning");
      return;
    }

    try {
      setSubmitting(true);

      const newPost = {
        title: title.trim(),
        content: content.trim(),
        author: author.trim(),
      };

      // API returns res.data directly
      await uploadBlog(newPost);

      setTitle("");
      setContent("");
      setAuthor("");

      setDialogOpen(false);

      showNotification("Your article has been published successfully!");

      await fetchBlogs();
    } catch (err) {
      console.error("Blog upload failed:", err);

      showNotification(
        err.response?.data?.message || "Failed to publish blog.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const closeNotification = () => {
    setNotification((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const formatDate = (date) => {
    if (!date) return "Community post";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Community post";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const featuredBlog =
    activeCategory === "All" && !search
      ? filteredBlogs[0]
      : null;

  const remainingBlogs = featuredBlog
    ? filteredBlogs.filter((post) => post !== featuredBlog)
    : filteredBlogs;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#20251F]">

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-[#202C25] text-white">

        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#D5A65B]/10 blur-3xl" />

        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#8FA58D]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">

          <div className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#DDBB83]">
            <AutoStories fontSize="small" />
            DevConnect Journal
          </div>

          <div className="grid items-center gap-12 md:grid-cols-[1.3fr_0.7fr]">

            <div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                Ideas worth sharing.
                <span className="block text-[#DDBB83]">
                  Knowledge worth growing.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
                A space for developers to share what they build,
                what they learn, and the ideas that move technology forward.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Button
                  onClick={() => setDialogOpen(true)}
                  variant="contained"
                  startIcon={<EditNote />}
                  sx={{
                    bgcolor: "#DDBB83",
                    color: "#202C25",
                    px: 3,
                    py: 1.5,
                    borderRadius: "10px",
                    fontWeight: 700,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#EBCB9C",
                    },
                  }}
                >
                  Write an article
                </Button>

                <Button
                  href="#articles"
                  endIcon={<ArrowForward />}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  Explore articles
                </Button>

              </div>
            </div>

            {/* Decorative journal card */}

            <div className="hidden md:block">

              <div className="relative mx-auto max-w-sm rotate-2 rounded-2xl border border-white/15 bg-white/5 p-7 shadow-2xl backdrop-blur">

                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#DDBB83]">
                    Community notes
                  </span>

                  <MenuBook sx={{ color: "#DDBB83" }} />
                </div>

                <div className="space-y-5">
                  <div className="h-2 w-20 rounded bg-[#DDBB83]/70" />
                  <div className="h-4 w-full rounded bg-white/70" />
                  <div className="h-4 w-4/5 rounded bg-white/50" />
                  <div className="h-4 w-3/5 rounded bg-white/30" />

                  <div className="my-7 border-t border-white/10" />

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#DDBB83]/30" />

                    <div>
                      <div className="h-3 w-24 rounded bg-white/60" />
                      <div className="mt-2 h-2 w-16 rounded bg-white/30" />
                    </div>
                  </div>
                </div>

                <p className="mt-8 text-sm italic text-white/60">
                  "Every developer has something worth teaching."
                </p>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= COMMUNITY STATS ================= */}

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-8 md:grid-cols-3 md:px-10">

        {[
          {
            label: "Community articles",
            value: blogPosts.length,
          },
          {
            label: "Knowledge shared",
            value: "Open to everyone",
          },
          {
            label: "Learning together",
            value: "Every day",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="rounded-xl border border-[#E7E4DC] bg-white p-5"
          >
            <p className="text-2xl font-bold text-[#26372B]">
              {item.value}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              {item.label}
            </p>
          </div>

        ))}

      </section>

      {/* ================= BLOG SECTION ================= */}

      <section
        id="articles"
        className="mx-auto max-w-7xl px-5 pb-20 md:px-10"
      >

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A7793D]">
              Explore the journal
            </p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ideas from the community
            </h2>

            <p className="mt-3 text-gray-500">
              Discover experiences, tutorials and fresh perspectives.
            </p>

          </div>

          <Button
            onClick={() => setDialogOpen(true)}
            startIcon={<Add />}
            variant="outlined"
            sx={{
              borderColor: "#26372B",
              color: "#26372B",
              borderRadius: "9px",
              textTransform: "none",
              fontWeight: 700,
              px: 2.5,
              py: 1.2,
              alignSelf: "flex-start",
            }}
          >
            Publish your story
          </Button>

        </div>

        {/* SEARCH */}

        <div className="mb-6">

          <TextField
            fullWidth
            placeholder="Search articles, topics or authors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "#888" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "white",
                borderRadius: "12px",
              },
            }}
          />

        </div>

        {/* CATEGORY FILTER */}

        <div className="mb-10 flex flex-wrap gap-2">

          {categories.map((category) => (

            <Chip
              key={category}
              label={category}
              clickable
              onClick={() => setActiveCategory(category)}
              sx={{
                px: 1,
                py: 2.3,
                borderRadius: "8px",
                fontWeight: 600,

                bgcolor:
                  activeCategory === category
                    ? "#26372B"
                    : "white",

                color:
                  activeCategory === category
                    ? "white"
                    : "#555",

                border:
                  activeCategory === category
                    ? "1px solid #26372B"
                    : "1px solid #E5E1D8",

                "&:hover": {
                  bgcolor:
                    activeCategory === category
                      ? "#26372B"
                      : "#EEECE5",
                },
              }}
            />

          ))}

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="flex justify-center py-20">
            <CircularProgress sx={{ color: "#26372B" }} />
          </div>

        ) : error ? (

          <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">

            <p className="text-red-700">{error}</p>

            <Button onClick={fetchBlogs} sx={{ mt: 2 }}>
              Try again
            </Button>

          </div>

        ) : (

          <>

            {/* FEATURED BLOG */}

            {featuredBlog && (

              <div className="mb-12 grid overflow-hidden rounded-2xl border border-[#E8E4DA] bg-white md:grid-cols-2">

                <div className="flex min-h-[280px] items-center justify-center bg-[#DCE2D8] p-10">

                  <div className="text-center">

                    <ArticleOutlined
                      sx={{
                        fontSize: 85,
                        color: "#536C57",
                      }}
                    />

                    <p className="mt-3 text-sm font-bold uppercase tracking-widest text-[#536C57]">
                      Featured writing
                    </p>

                  </div>

                </div>

                <div className="flex flex-col justify-center p-7 md:p-10">

                  <Chip
                    label="Community pick"
                    size="small"
                    sx={{
                      mb: 4,
                      width: "fit-content",
                      bgcolor: "#F2E8D7",
                      color: "#805B2F",
                      fontWeight: 700,
                    }}
                  />

                  <h3 className="text-2xl font-bold leading-snug md:text-3xl">
                    {featuredBlog.title}
                  </h3>

                  <p className="mt-4 line-clamp-4 leading-7 text-gray-500">
                    {featuredBlog.content}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">

                    <div>
                      <p className="font-semibold text-[#26372B]">
                        {featuredBlog.author || "Community member"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {getReadingTime(featuredBlog.content)} min read
                      </p>
                    </div>

                    <span className="text-sm font-bold text-[#A7793D]">
                      Featured article
                    </span>

                  </div>

                </div>

              </div>

            )}

            {/* ARTICLE GRID */}

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-bold">
                {search ? "Search results" : "Latest articles"}
              </h3>

              <span className="text-sm text-gray-500">
                {filteredBlogs.length} articles
              </span>

            </div>

            {remainingBlogs.length === 0 ? (

              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">

                <ArticleOutlined
                  sx={{
                    fontSize: 55,
                    color: "#A5A59D",
                  }}
                />

                <h3 className="mt-4 text-xl font-bold">
                  {filteredBlogs.length === 0
                    ? "No articles found"
                    : "You're all caught up!"}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {filteredBlogs.length === 0
                    ? "Try another search term or publish the first article."
                    : "There are no more articles to display."}
                </p>

                {filteredBlogs.length === 0 && (
                  <Button
                    onClick={() => setDialogOpen(true)}
                    startIcon={<Add />}
                    sx={{
                      mt: 3,
                      color: "#26372B",
                    }}
                  >
                    Write an article
                  </Button>
                )}

              </div>

            ) : (

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {remainingBlogs.map((post, index) => (

                  <article
                    key={post._id || post.id || index}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E4DA] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    <div
                      className="flex h-40 items-center justify-center"
                      style={{
                        background: [
                          "#E7EBDD",
                          "#F0E5D7",
                          "#E4E8EF",
                          "#F0E2E2",
                        ][index % 4],
                      }}
                    >

                      <ArticleOutlined
                        sx={{
                          fontSize: 60,
                          color: "#536C57",
                          opacity: 0.75,
                        }}
                      />

                    </div>

                    <div className="flex flex-1 flex-col p-6">

                      <div className="mb-4 flex items-center justify-between gap-2">

                        <Chip
                          label={post.category || "Community"}
                          size="small"
                          sx={{
                            bgcolor: "#F3F0E8",
                            color: "#78603D",
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        />

                        <span className="text-xs text-gray-400">
                          {getReadingTime(post.content)} min read
                        </span>

                      </div>

                      <h3 className="line-clamp-2 text-xl font-bold leading-snug transition-colors group-hover:text-[#A7793D]">
                        {post.title}
                      </h3>

                      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-7 text-gray-500">
                        {post.content}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">

                        <div>

                          <p className="text-sm font-semibold text-[#26372B]">
                            {post.author || "Community member"}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatDate(post.createdAt)}
                          </p>

                        </div>

                        <MenuBook
                          sx={{
                            color: "#A7793D",
                            fontSize: 21,
                          }}
                        />

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </>

        )}

      </section>

      {/* ================= PUBLISH BLOG DIALOG ================= */}

      <Dialog
        open={dialogOpen}
        onClose={() => !submitting && setDialogOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: "16px",
            p: 1,
          },
        }}
      >

        <DialogTitle className="flex items-center justify-between">

          <div>

            <p className="text-2xl font-bold text-[#26372B]">
              Share your knowledge
            </p>

            <p className="mt-1 text-sm font-normal text-gray-500">
              Your experience could help another developer.
            </p>

          </div>

          <IconButton
            disabled={submitting}
            onClick={() => setDialogOpen(false)}
          >
            <Close />
          </IconButton>

        </DialogTitle>

        <form onSubmit={handleSubmit}>

          <DialogContent className="space-y-4">

            <TextField
              label="Article title"
              placeholder="What would you like to share?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
              inputProps={{
                maxLength: 150,
              }}
            />

            <TextField
              label="Author name"
              placeholder="Your name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              fullWidth
              required
            />

            <TextField
              label="Your article"
              placeholder="Start writing your thoughts, tutorials or experiences..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              multiline
              rows={8}
              fullWidth
              required
            />

            <p className="text-xs text-gray-400">
              Tip: Use paragraphs and clear explanations to make your article
              easier to read.
            </p>

          </DialogContent>

          <DialogActions className="px-6 pb-5">

            <Button
              disabled={submitting}
              onClick={() => setDialogOpen(false)}
              sx={{
                color: "#666",
                textTransform: "none",
              }}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={submitting}
              variant="contained"
              startIcon={
                submitting ? (
                  <CircularProgress size={17} color="inherit" />
                ) : (
                  <Add />
                )
              }
              sx={{
                bgcolor: "#26372B",
                borderRadius: "8px",
                px: 3,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#3B5240",
                },
              }}
            >
              {submitting ? "Publishing..." : "Publish article"}
            </Button>

          </DialogActions>

        </form>

      </Dialog>

      {/* ================= NOTIFICATIONS ================= */}

      <Snackbar
        open={notification.open}
        autoHideDuration={3500}
        onClose={closeNotification}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >

        <Alert
          severity={notification.severity}
          variant="filled"
          onClose={closeNotification}
        >
          {notification.message}
        </Alert>

      </Snackbar>

    </div>
  );
};

export default InsightsAndBlog;
