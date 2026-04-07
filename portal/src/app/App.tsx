import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "../components/AppLayout";
import { AriaDetailPage } from "../pages/AriaDetailPage";
import { AssistantPage } from "../pages/AssistantPage";
import { CheckinPage } from "../pages/CheckinPage";
import { ContentDetailPage } from "../pages/ContentDetailPage";
import { HomePage } from "../pages/HomePage";
import { KnowledgeDetailPage } from "../pages/KnowledgeDetailPage";
import { LearningCenterPage } from "../pages/LearningCenterPage";
import { ProfilePage } from "../pages/ProfilePage";
import { SearchPage } from "../pages/SearchPage";

export function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/content/:id" element={<ContentDetailPage />} />
        <Route path="/knowledge/:id" element={<KnowledgeDetailPage />} />
        <Route path="/aria/:id" element={<AriaDetailPage />} />
        <Route path="/learning" element={<LearningCenterPage />} />
        <Route path="/me" element={<ProfilePage />} />
        <Route path="/checkin" element={<CheckinPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </AppLayout>
  );
}
