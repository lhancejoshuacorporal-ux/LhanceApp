import React, { useState } from 'react';
import ShipList from './components/ShipList';
import ShipForm from './components/ShipForm';
import RouteList from './components/RouteList';
import RouteForm from './components/RouteForm';
import ScheduleList from './components/ScheduleList';
import ScheduleForm from './components/ScheduleForm';
import { Ship, Route, Calendar } from 'lucide-react';

const App = () => {
    const [view, setView] = useState('ships'); // ships, routes, schedules
    const [editingItem, setEditingItem] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const handleEdit = (item) => {
        setEditingItem(item);
        setShowForm(true);
    };

    const handleAdd = () => {
        setEditingItem(null);
        setShowForm(true);
    };

    const handleSave = () => {
        setShowForm(false);
        setEditingItem(null);
    };

    const handleViewChange = (newView) => {
        setView(newView);
        setShowForm(false);
        setEditingItem(null);
    };

    return (
        <div className="min-h-screen">
            <nav className="bg-blue-800 text-white p-4 shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Lancy Shipping Line</h1>
                    <div className="flex gap-6">
                        <button
                            onClick={() => handleViewChange('ships')}
                            className={`flex items-center gap-2 ${view === 'ships' ? 'font-bold underline' : ''}`}
                        >
                            <Ship size={20} /> Ships
                        </button>
                        <button
                            onClick={() => handleViewChange('routes')}
                            className={`flex items-center gap-2 ${view === 'routes' ? 'font-bold underline' : ''}`}
                        >
                            <Route size={20} /> Routes
                        </button>
                        <button
                            onClick={() => handleViewChange('schedules')}
                            className={`flex items-center gap-2 ${view === 'schedules' ? 'font-bold underline' : ''}`}
                        >
                            <Calendar size={20} /> Schedules
                        </button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto mt-8 px-4">
                {showForm ? (
                    <>
                        {view === 'ships' && (
                            <ShipForm
                                ship={editingItem}
                                onSave={handleSave}
                                onCancel={() => setShowForm(false)}
                            />
                        )}
                        {view === 'routes' && (
                            <RouteForm
                                route={editingItem}
                                onSave={handleSave}
                                onCancel={() => setShowForm(false)}
                            />
                        )}
                        {view === 'schedules' && (
                            <ScheduleForm
                                schedule={editingItem}
                                onSave={handleSave}
                                onCancel={() => setShowForm(false)}
                            />
                        )}
                    </>
                ) : (
                    <>
                        {view === 'ships' && (
                            <ShipList onEdit={handleEdit} onAdd={handleAdd} />
                        )}
                        {view === 'routes' && (
                            <RouteList onEdit={handleEdit} onAdd={handleAdd} />
                        )}
                        {view === 'schedules' && (
                            <ScheduleList onEdit={handleEdit} onAdd={handleAdd} />
                        )}
                    </>
                )}
            </main>
        </div>
    );
};

export default App;
