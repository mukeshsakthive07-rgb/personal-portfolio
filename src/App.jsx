import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import PageLoader from "./components/common/PageLoader";
import {
  Home,
  About,
  Education,
  Skills,
  Projects,
  ProjectDetail,
  Experience,
  Certifications,
  Achievements,
  Resume,
  Contact,
  NotFound
} from "./routes/lazyPages";

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />

            <Route path="about" element={<About />} />
            <Route path="education" element={<Education />} />
            <Route path="skills" element={<Skills />} />

            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetail />} />

            <Route path="experience" element={<Experience />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="achievements" element={<Achievements />} />

            <Route path="resume" element={<Resume />} />
            <Route path="contact" element={<Contact />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
