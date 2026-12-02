import React, { useState, useRef, useEffect } from "react";
import Tilt from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds)) return "00:00";
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};

const WorkCard = ({
  project,
  index,
  isActive,
  onSelect,
  onOpenModal,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoPreviewRef = useRef(null);

  useEffect(() => {
    if (isHovered && videoPreviewRef.current) {
      videoPreviewRef.current.currentTime = 0;
      videoPreviewRef.current.play().catch(() => {});
    } else if (videoPreviewRef.current) {
      videoPreviewRef.current.pause();
    }
  }, [isHovered]);

  return (
    <div className='relative flex flex-col items-center h-full'>
      {/* Active violet indicator dot above the card */}
      <div className={`h-4 mb-2 flex items-center justify-center transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}>
        <span className='w-2.5 h-2.5 rounded-full bg-[#915EFF] shadow-[0_0_12px_#915EFF] animate-pulse' />
      </div>

      <Tilt
        options={{
          max: 15,
          scale: 1.02,
          speed: 400,
        }}
        className={`w-full bg-tertiary p-5 sm:p-6 rounded-[24px] transition-all duration-300 shadow-2xl flex flex-col justify-between h-full group cursor-pointer border ${
          isActive
            ? "border-[#915EFF] shadow-[0_0_30px_rgba(145,94,255,0.25)]"
            : "border-white/5 hover:border-[#915EFF]/50"
        }`}
        onClick={() => {
          onSelect();
          onOpenModal(project);
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div>
          {/* Card Media Header */}
          <div className='relative w-full h-[210px] sm:h-[220px] rounded-[18px] overflow-hidden bg-black/60'>
            {/* Base Image */}
            <img
              src={project.thumbnail || project.image}
              alt={project.name}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isHovered ? "scale-105" : "scale-100"
              }`}
            />

            {/* Hover Video Preview */}
            {project.video && (
              <video
                ref={videoPreviewRef}
                src={project.video}
                muted
                loop
                playsInline
                preload='metadata'
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {/* Subtle Gradient Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none opacity-80 group-hover:opacity-40 transition-opacity' />

            {/* Category Pill on top left */}
            <div className='absolute top-3 left-3 pointer-events-none'>
              <span className='px-2.5 py-1 rounded-md text-[11px] font-semibold bg-black/60 backdrop-blur-md text-[#00cea8] border border-[#00cea8]/30 flex items-center gap-1.5'>
                <span className='w-1.5 h-1.5 rounded-full bg-[#00cea8] animate-pulse' />
                {project.category}
              </span>
            </div>

            {/* Violet Circular Play Button (Top-Right) */}
            <div className='absolute top-3 right-3 z-10'>
              <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#915EFF] to-[#7038e8] hover:from-[#7e47f0] hover:to-[#5d2ac9] shadow-[0_0_15px_rgba(145,94,255,0.6)] flex items-center justify-center transition-all duration-300 transform group-hover:scale-110'>
                <svg
                  className='w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white translate-x-0.5'
                  viewBox='0 0 24 24'
                >
                  <path d='M8 5v14l11-7z' />
                </svg>
              </div>
            </div>

            {/* Bottom preview hint */}
            <div className='absolute bottom-2.5 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 text-[11px] font-semibold text-white/90 bg-black/70 px-2.5 py-1 rounded-full backdrop-blur-sm'>
              <span>Play Video</span>
              <svg className='w-3 h-3 fill-current text-[#00cea8]' viewBox='0 0 24 24'>
                <path d='M5 12h14M12 5l7 7-7 7' stroke='currentColor' strokeWidth='2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </div>
          </div>

          {/* Card Content */}
          <div className='mt-5'>
            {/* Violet Number (01, 02, etc.) */}
            <span className='text-[#915EFF] font-mono font-bold text-sm tracking-wider block mb-1'>
              {project.number || `0${index + 1}`}
            </span>

            {/* Work Title */}
            <h3 className='text-white font-bold text-[20px] sm:text-[22px] leading-snug group-hover:text-[#915EFF] transition-colors'>
              {project.name}
            </h3>

            {/* Work Description */}
            <p className='mt-2.5 text-secondary text-[13.5px] leading-relaxed line-clamp-3'>
              {project.description}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className='mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-2'>
          {project.tags.map((tag) => (
            <span
              key={`${project.name}-${tag.name}`}
              className={`text-[12px] font-mono ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </Tilt>
    </div>
  );
};

const Works = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalVideoPlaying, setIsModalVideoPlaying] = useState(false);
  const [viewMode, setViewMode] = useState("carousel"); // "carousel" or "grid"
  const [modalCurrentTime, setModalCurrentTime] = useState(0);
  const [modalDuration, setModalDuration] = useState(0);
  const [modalVolume, setModalVolume] = useState(1);
  const [isModalMuted, setIsModalMuted] = useState(false);

  const modalVideoRef = useRef(null);
  const modalProgressBarRef = useRef(null);

  // Play video when modal opens
  useEffect(() => {
    if (selectedProject?.video && modalVideoRef.current) {
      modalVideoRef.current.currentTime = 0;
      modalVideoRef.current
        .play()
        .then(() => setIsModalVideoPlaying(true))
        .catch(() => setIsModalVideoPlaying(false));
    } else {
      setIsModalVideoPlaying(false);
    }
  }, [selectedProject]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const toggleModalPlay = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().then(() => setIsModalVideoPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsModalVideoPlaying(false);
    }
  };

  const handleModalSeek = (e) => {
    const video = modalVideoRef.current;
    const bar = modalProgressBarRef.current;
    if (!video || !bar) return;
    const rect = bar.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = pos * modalDuration;
    setModalCurrentTime(video.currentTime);
  };

  const toggleModalMute = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    video.muted = !isModalMuted;
    setIsModalMuted(!isModalMuted);
  };

  const handleModalVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    const video = modalVideoRef.current;
    if (!video) return;
    video.volume = val;
    setModalVolume(val);
    if (val === 0) {
      video.muted = true;
      setIsModalMuted(true);
    } else if (isModalMuted) {
      video.muted = false;
      setIsModalMuted(false);
    }
  };

  const toggleModalFullscreen = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    if (!document.fullscreenElement) {
      if (video.requestFullscreen) video.requestFullscreen();
      else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  const scrollToSection = (id) => {
    setSelectedProject(null);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Build visible items for 3-item carousel (cyclical)
  const getVisibleProjects = () => {
    const total = projects.length;
    // Show 3 items: currentIndex, (currentIndex + 1) % total, (currentIndex + 2) % total
    return [
      projects[currentIndex],
      projects[(currentIndex + 1) % total],
      projects[(currentIndex + 2) % total],
    ];
  };

  const visibleCards = getVisibleProjects();
  const modalProgressPercent = modalDuration > 0 ? (modalCurrentTime / modalDuration) * 100 : 0;

  return (
    <>
      {/* Section Heading */}
      <motion.div variants={textVariant()}>
        <div className='flex items-center gap-2'>
          <span className='w-2 h-2 rounded-full bg-[#915EFF] animate-ping' />
          <p className={`${styles.sectionSubText}`}>Featured Portfolio</p>
        </div>
        <h2 className={`${styles.sectionHeadText}`}>Selected Works.</h2>
      </motion.div>

      {/* Description & View Switcher */}
      <div className='w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mt-3'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='text-secondary text-[16px] sm:text-[17px] max-w-3xl leading-[28px] sm:leading-[30px]'
        >
          A curated portfolio of high-impact commercial video productions, 3D CGI motion
          designs, and visual effects case studies. Each project exemplifies rigorous art
          direction, rhythm-driven editing, and retention architecture engineered for international clients.
        </motion.p>

        {/* View Mode Toggle & Carousel Controls */}
        <div className='flex items-center gap-2 self-start md:self-auto'>
          <button
            onClick={() => setViewMode(viewMode === "carousel" ? "grid" : "carousel")}
            className='px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 hover:border-[#915EFF]/40 transition-colors flex items-center gap-1.5'
          >
            {viewMode === "carousel" ? (
              <>
                <svg className='w-3.5 h-3.5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                  <rect x='3' y='3' width='7' height='7' />
                  <rect x='14' y='3' width='7' height='7' />
                  <rect x='14' y='14' width='7' height='7' />
                  <rect x='3' y='14' width='7' height='7' />
                </svg>
                <span>Grid View</span>
              </>
            ) : (
              <>
                <svg className='w-3.5 h-3.5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                  <rect x='2' y='7' width='20' height='10' rx='2' />
                  <path d='M8 7v10M16 7v10' />
                </svg>
                <span>Carousel View</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* MAIN WORKS DISPLAY */}
      {viewMode === "carousel" ? (
        <div className='mt-12 relative'>
          {/* Carousel Arrows */}
          <div className='flex items-center justify-end gap-3 mb-4'>
            <button
              onClick={handlePrev}
              className='w-10 h-10 rounded-full bg-tertiary hover:bg-[#1d1836] border border-white/10 hover:border-[#915EFF]/50 text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg group'
              aria-label='Previous work'
            >
              <svg className='w-4 h-4 text-white group-hover:text-[#915EFF] transition-colors' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                <path d='M15 19l-7-7 7-7' />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className='w-10 h-10 rounded-full bg-tertiary hover:bg-[#1d1836] border border-white/10 hover:border-[#915EFF]/50 text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg group'
              aria-label='Next work'
            >
              <svg className='w-4 h-4 text-white group-hover:text-[#915EFF] transition-colors' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                <path d='M9 5l7 7-7 7' />
              </svg>
            </button>
          </div>

          {/* Desktop 3-Card Carousel (Exact match to Screenshot 1, 2, 3) */}
          <div className='hidden lg:grid lg:grid-cols-3 gap-6 items-stretch'>
            {visibleCards.map((project, idx) => (
              <WorkCard
                key={`carousel-desktop-${project.name}-${idx}`}
                project={project}
                index={idx}
                isActive={idx === 0} // highlight active card
                onSelect={() => {}}
                onOpenModal={setSelectedProject}
              />
            ))}
          </div>

          {/* Tablet 2-Card Display */}
          <div className='hidden sm:grid lg:hidden sm:grid-cols-2 gap-6 items-stretch'>
            {visibleCards.slice(0, 2).map((project, idx) => (
              <WorkCard
                key={`carousel-tablet-${project.name}-${idx}`}
                project={project}
                index={idx}
                isActive={idx === 0}
                onSelect={() => {}}
                onOpenModal={setSelectedProject}
              />
            ))}
          </div>

          {/* Mobile 1-Card Display */}
          <div className='block sm:hidden'>
            <WorkCard
              project={projects[currentIndex]}
              index={currentIndex}
              isActive={true}
              onSelect={() => {}}
              onOpenModal={setSelectedProject}
            />
          </div>

          {/* Pagination Indicators matching site theme */}
          <div className='mt-10 flex items-center justify-center gap-2.5'>
            {projects.map((proj, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={`dot-${proj.name}-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 ${
                    isSelected
                      ? "w-7 h-2 rounded-full bg-[#915EFF] shadow-[0_0_12px_#915EFF]"
                      : "w-2 h-2 rounded-full bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>
      ) : (
        /* Grid View: All 5 works cleanly arranged */
        <div className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'>
          {projects.map((project, index) => (
            <WorkCard
              key={`grid-${project.name}-${index}`}
              project={project}
              index={index}
              isActive={index === currentIndex}
              onSelect={() => setCurrentIndex(index)}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      )}

      {/* Interactive Project Video Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className='fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto'
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-4xl bg-[#100d25] border border-[#915EFF]/40 rounded-3xl overflow-hidden shadow-2xl my-6'
            >
              {/* Modal Video Player Container */}
              <div className='relative w-full aspect-video bg-black flex items-center justify-center group overflow-hidden'>
                {selectedProject.video ? (
                  <>
                    <video
                      key={selectedProject.name}
                      ref={modalVideoRef}
                      src={selectedProject.video}
                      poster={selectedProject.thumbnail || selectedProject.image}
                      playsInline
                      preload='auto'
                      onClick={toggleModalPlay}
                      onTimeUpdate={() => {
                        if (modalVideoRef.current) {
                          setModalCurrentTime(modalVideoRef.current.currentTime);
                        }
                      }}
                      onLoadedMetadata={() => {
                        if (modalVideoRef.current) {
                          setModalDuration(modalVideoRef.current.duration);
                        }
                      }}
                      onPlay={() => setIsModalVideoPlaying(true)}
                      onPause={() => setIsModalVideoPlaying(false)}
                      className='w-full h-full object-contain cursor-pointer'
                    />

                    {/* Big Center Play Button Overlay when paused */}
                    {!isModalVideoPlaying && (
                      <div
                        onClick={toggleModalPlay}
                        className='absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer transition-opacity'
                      >
                        <button
                          type='button'
                          onClick={toggleModalPlay}
                          className='w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-[#915EFF] to-[#7038e8] hover:from-[#7e47f0] hover:to-[#5d2ac9] text-white flex items-center justify-center shadow-[0_0_35px_rgba(145,94,255,0.6)] transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-white/20'
                          aria-label='Play Video'
                        >
                          <svg className='w-8 h-8 sm:w-10 sm:h-10 fill-white translate-x-0.5' viewBox='0 0 24 24'>
                            <path d='M8 5v14l11-7z' />
                          </svg>
                        </button>
                      </div>
                    )}

                    {/* Custom Video Control Bar */}
                    <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-3 sm:p-4 transition-opacity duration-300'>
                      {/* Scrubber Progress Bar */}
                      <div
                        ref={modalProgressBarRef}
                        onClick={handleModalSeek}
                        className='relative w-full h-2 hover:h-3 bg-white/20 rounded-full cursor-pointer transition-all duration-150 mb-2.5 flex items-center group/bar'
                      >
                        <div
                          className='h-full bg-gradient-to-r from-[#915EFF] via-[#00cea8] to-[#ff007f] rounded-full relative'
                          style={{ width: `${modalProgressPercent}%` }}
                        >
                          <div className='absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md scale-0 group-hover/bar:scale-100 transition-transform' />
                        </div>
                      </div>

                      {/* Controls Row */}
                      <div className='flex items-center justify-between text-white text-xs sm:text-sm font-medium'>
                        {/* Play/Pause & Time */}
                        <div className='flex items-center gap-3'>
                          <button
                            onClick={toggleModalPlay}
                            className='hover:text-[#915EFF] transition-colors p-1'
                            title={isModalVideoPlaying ? "Pause" : "Play"}
                          >
                            {isModalVideoPlaying ? (
                              <svg className='w-5 h-5 fill-current' viewBox='0 0 24 24'>
                                <path d='M6 19h4V5H6v14zm8-14v14h4V5h-4z' />
                              </svg>
                            ) : (
                              <svg className='w-5 h-5 fill-current' viewBox='0 0 24 24'>
                                <path d='M8 5v14l11-7z' />
                              </svg>
                            )}
                          </button>

                          <span className='font-mono text-xs text-secondary'>
                            {formatTime(modalCurrentTime)} / {formatTime(modalDuration)}
                          </span>
                        </div>

                        {/* Right: Volume & Fullscreen */}
                        <div className='flex items-center gap-3'>
                          <button
                            onClick={toggleModalMute}
                            className='hover:text-[#915EFF] transition-colors p-1'
                          >
                            {isModalMuted || modalVolume === 0 ? (
                              <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                                <path d='M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z' />
                              </svg>
                            ) : (
                              <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                                <path d='M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z' />
                              </svg>
                            )}
                          </button>
                          <input
                            type='range'
                            min='0'
                            max='1'
                            step='0.05'
                            value={isModalMuted ? 0 : modalVolume}
                            onChange={handleModalVolumeChange}
                            className='w-16 h-1 bg-white/20 accent-[#915EFF] cursor-pointer'
                            title='Volume'
                          />
                          <button
                            onClick={toggleModalFullscreen}
                            className='hover:text-[#915EFF] transition-colors p-1'
                            title='Fullscreen'
                          >
                            <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                              <path d='M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z' />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className='w-full h-full object-cover'
                  />
                )}

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className='absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-colors'
                  aria-label='Close modal'
                >
                  ✕
                </button>

                {/* Category Badge */}
                <div className='absolute bottom-16 sm:bottom-14 left-4 z-10 pointer-events-none'>
                  <span className='px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#915EFF] to-[#7038e8] text-white shadow-lg font-mono'>
                    {selectedProject.number} • {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className='p-6 sm:p-8'>
                <div className='flex items-center gap-2 mb-1'>
                  <span className='text-[#915EFF] font-mono text-sm font-bold'>
                    {selectedProject.number || "01"}
                  </span>
                </div>
                <h3 className='text-white font-bold text-2xl sm:text-3xl'>
                  {selectedProject.name}
                </h3>

                <p className='mt-3 text-secondary text-sm sm:text-base leading-relaxed'>
                  {selectedProject.description}
                </p>

                {/* Detailed Spec Grid */}
                <div className='mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-black/40 border border-white/5'>
                  <div>
                    <h4 className='text-[#00cea8] text-xs uppercase font-bold tracking-wider'>
                      Deliverables &amp; Scope
                    </h4>
                    <p className='text-white text-sm mt-1 font-medium'>
                      {selectedProject.deliverables || "Motion Graphics, Video Edit, Color Grade"}
                    </p>
                  </div>
                  <div>
                    <h4 className='text-[#dfd9ff] text-xs uppercase font-bold tracking-wider'>
                      Software &amp; Production Stack
                    </h4>
                    <p className='text-white text-sm mt-1 font-medium'>
                      {selectedProject.stack || "After Effects • Premiere Pro"}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className='mt-5 flex flex-wrap gap-2'>
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag.name}
                      className={`text-xs px-2.5 py-1 rounded-md bg-white/5 ${tag.color}`}
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className='mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3 justify-end'>
                  <button
                    onClick={() => scrollToSection("#showreel")}
                    className='bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 px-5 rounded-xl border border-white/20 transition-colors text-sm flex items-center gap-2'
                  >
                    <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                      <path d='M8 5v14l11-7z' />
                    </svg>
                    Watch Full Master Reel
                  </button>
                  <button
                    onClick={() => scrollToSection("#contact")}
                    className='bg-gradient-to-r from-[#915EFF] to-[#7038e8] hover:from-[#7e47f0] hover:to-[#5d2ac9] text-white font-bold py-2.5 px-6 rounded-xl shadow-[0_0_20px_rgba(145,94,255,0.4)] transition-transform transform hover:scale-105 flex items-center gap-2 text-sm'
                  >
                    <span>Initiate Project</span>
                    <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                      <path d='M14 5l7 7m0 0l-7 7m7-7H3' stroke='currentColor' strokeWidth='2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SectionWrapper(Works, "projects");
