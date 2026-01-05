import { BrowserRouter, Route, Routes } from "react-router-dom";

import Form from "./pages/user/_form";
import Dashboard from "./pages/admin/_dashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Form />} />
                <Route path="/admin" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
