import React, { useEffect, useState } from 'react';
import { getSchedules, deleteSchedule } from '../api/api';
import { Trash2, Edit, Plus, Clock } from 'lucide-react';

const ScheduleList = ({ onEdit, onAdd }) => {
    const [schedules, setSchedules] = useState([]);

    useEffect(() => {
        fetchSchedules();
    }, []);

    const fetchSchedules = async () => {
        try {
            const res = await getSchedules();
            setSchedules(res.data);
        } catch (err) {
            console.error('Error fetching schedules', err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this schedule?')) {
            try {
                await deleteSchedule(id);
                fetchSchedules();
            } catch (err) {
                console.error('Error deleting schedule', err);
            }
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        return new Date(dateStr).toLocaleString();
    };

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Schedules</h2>
                <button
                    onClick={onAdd}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    <Plus size={18} /> Add Schedule
                </button>
            </div>
            <div className="overflow-x-auto bg-white rounded-lg shadow">
                <table className="min-w-full table-auto">
                    <thead className="bg-gray-100 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ship</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {schedules.map((schedule) => (
                            <tr key={schedule.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{schedule.ship_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.origin} → {schedule.destination}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(schedule.departure_at)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(schedule.arrival_at)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => onEdit(schedule)} className="text-blue-600 hover:text-blue-900 mr-4"><Edit size={16} /></button>
                                    <button onClick={() => handleDelete(schedule.id)} className="text-red-600 hover:text-red-900"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ScheduleList;
