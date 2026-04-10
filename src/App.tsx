/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { JunctionRenderer } from './components/JunctionRenderer';
import { ArmSpec } from './lib/geometry';
import { Plus, Trash2 } from 'lucide-react';

const COLORS = ["#f2a65a", "#7dbcf6", "#84c97a", "#e07878", "#c97ae0"];

export default function App() {
    const [intersectionHeight, setIntersectionHeight] = useState<number>(0);
    const [guardRailHeight, setGuardRailHeight] = useState<number>(0.8);
    const [guardRailThickness, setGuardRailThickness] = useState<number>(0.2);
    const [bridgeDepth, setBridgeDepth] = useState<number>(1.5);
    const [bridgeInset, setBridgeInset] = useState<number>(1.5);
    const [arms, setArms] = useState<ArmSpec[]>([
        { id: '1', name: "Segment 1", angle_deg: -90.0, outer_height: 0.0, fill_color: COLORS[0], width: 10.0, pavement_width_left: 2.0, pavement_width_right: 2.0 },
        { id: '2', name: "Segment 2", angle_deg: 30.0, outer_height: 2.0, fill_color: COLORS[1], width: 10.0, pavement_width_left: 2.0, pavement_width_right: 2.0 },
        { id: '3', name: "Segment 3", angle_deg: 150.0, outer_height: 2.0, fill_color: COLORS[2], width: 10.0, pavement_width_left: 2.0, pavement_width_right: 2.0 },
    ]);

    const addArm = () => {
        if (arms.length >= 5) return;
        const newId = Math.random().toString(36).substring(7);
        const newColor = COLORS[arms.length % COLORS.length];
        setArms([...arms, { 
            id: newId, 
            name: `Segment ${arms.length + 1}`, 
            angle_deg: 0, 
            outer_height: 0, 
            fill_color: newColor,
            width: 10.0,
            pavement_width_left: 2.0,
            pavement_width_right: 2.0
        }]);
    };

    const removeArm = (id: string) => {
        if (arms.length <= 3) return;
        setArms(arms.filter(a => a.id !== id));
    };

    const updateArm = (id: string, field: keyof ArmSpec, value: number) => {
        setArms(arms.map(a => a.id === id ? { ...a, [field]: value } : a));
    };

    return (
        <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
            {/* Sidebar */}
            <div className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10">
                <div className="p-4 border-b border-gray-200">
                    <h1 className="text-xl font-semibold text-gray-900">Intersection Editor</h1>
                    <p className="text-sm text-gray-500 mt-1">Adjust topology and layout</p>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                        <h3 className="font-medium text-blue-900 mb-3">Global Settings</h3>
                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="text-xs font-medium text-blue-800">Intersection Elevation</label>
                                <span className="text-xs text-blue-600">{intersectionHeight.toFixed(1)}m</span>
                            </div>
                            <input 
                                type="range" 
                                min="-5" 
                                max="10" 
                                step="0.1"
                                value={intersectionHeight}
                                onChange={(e) => setIntersectionHeight(parseFloat(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 mt-3">
                                <label className="text-xs font-medium text-blue-800">Guard Rail Height</label>
                                <span className="text-xs text-blue-600">{guardRailHeight.toFixed(1)}m</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="3" 
                                step="0.1"
                                value={guardRailHeight}
                                onChange={(e) => setGuardRailHeight(parseFloat(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 mt-3">
                                <label className="text-xs font-medium text-blue-800">Guard Rail Thickness</label>
                                <span className="text-xs text-blue-600">{guardRailThickness.toFixed(1)}m</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="2" 
                                step="0.1"
                                value={guardRailThickness}
                                onChange={(e) => setGuardRailThickness(parseFloat(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 mt-3">
                                <label className="text-xs font-medium text-blue-800">Bridge Depth</label>
                                <span className="text-xs text-blue-600">{bridgeDepth.toFixed(1)}m</span>
                            </div>
                            <input 
                                type="range" 
                                min="0.5" 
                                max="5" 
                                step="0.1"
                                value={bridgeDepth}
                                onChange={(e) => setBridgeDepth(parseFloat(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 mt-3">
                                <label className="text-xs font-medium text-blue-800">Bridge Inset</label>
                                <span className="text-xs text-blue-600">{bridgeInset.toFixed(1)}m</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="5" 
                                step="0.1"
                                value={bridgeInset}
                                onChange={(e) => setBridgeInset(parseFloat(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                        </div>
                    </div>

                    {arms.map((arm, index) => (
                        <div key={arm.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 relative">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <div 
                                        className="w-3 h-3 rounded-full" 
                                        style={{ backgroundColor: arm.fill_color }}
                                    />
                                    <h3 className="font-medium text-gray-900">{arm.name}</h3>
                                </div>
                                {arms.length > 3 && (
                                    <button 
                                        onClick={() => removeArm(arm.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="text-xs font-medium text-gray-700">Angle (deg)</label>
                                        <span className="text-xs text-gray-500">{arm.angle_deg}°</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="-180" 
                                        max="180" 
                                        value={arm.angle_deg}
                                        onChange={(e) => updateArm(arm.id, 'angle_deg', parseFloat(e.target.value))}
                                        className="w-full accent-blue-600"
                                    />
                                </div>
                                
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="text-xs font-medium text-gray-700">End Elevation</label>
                                        <span className="text-xs text-gray-500">{arm.outer_height.toFixed(1)}m</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="-5" 
                                        max="10" 
                                        step="0.1"
                                        value={arm.outer_height}
                                        onChange={(e) => updateArm(arm.id, 'outer_height', parseFloat(e.target.value))}
                                        className="w-full accent-blue-600"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="text-xs font-medium text-gray-700">Road Width</label>
                                        <span className="text-xs text-gray-500">{arm.width.toFixed(1)}m</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="4" 
                                        max="20" 
                                        step="0.5"
                                        value={arm.width}
                                        onChange={(e) => updateArm(arm.id, 'width', parseFloat(e.target.value))}
                                        className="w-full accent-blue-600"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="text-xs font-medium text-gray-700">Pavement Left</label>
                                        <span className="text-xs text-gray-500">{arm.pavement_width_left.toFixed(1)}m</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="10" 
                                        step="0.5"
                                        value={arm.pavement_width_left}
                                        onChange={(e) => updateArm(arm.id, 'pavement_width_left', parseFloat(e.target.value))}
                                        className="w-full accent-blue-600"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="text-xs font-medium text-gray-700">Pavement Right</label>
                                        <span className="text-xs text-gray-500">{arm.pavement_width_right.toFixed(1)}m</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="10" 
                                        step="0.5"
                                        value={arm.pavement_width_right}
                                        onChange={(e) => updateArm(arm.id, 'pavement_width_right', parseFloat(e.target.value))}
                                        className="w-full accent-blue-600"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {arms.length < 5 && (
                        <button 
                            onClick={addArm}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
                        >
                            <Plus size={16} />
                            Add Road Segment
                        </button>
                    )}
                </div>
            </div>
            
            {/* Main Viewport */}
            <div className="flex-1 relative bg-gray-100">
                <JunctionRenderer arms={arms} intersectionHeight={intersectionHeight} guardRailHeight={guardRailHeight} guardRailThickness={guardRailThickness} bridgeDepth={bridgeDepth} bridgeInset={bridgeInset} />
                
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-lg shadow-sm border border-gray-200 text-sm text-gray-700 pointer-events-none">
                    <p className="font-medium mb-1">Controls:</p>
                    <ul className="space-y-1 text-xs text-gray-500">
                        <li>• Left Click + Drag to rotate</li>
                        <li>• Right Click + Drag to pan</li>
                        <li>• Scroll to zoom</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
