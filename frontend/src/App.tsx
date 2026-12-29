import {useEffect, useState} from 'react';
type Status = 'Healthy' | 'Warning' | 'Unavailable';
type Environment = { name: string; status: Status; version: string; lastUpdated: string; services: string[]; };
type Incident = { id: string; environment: string; description: string; severity: string };
type Release = { environment: string; version: string; scheduled: string };
type Dashboard = {environments: Environment[]; incidents: Incident[]; releases: Release[]; updatedAt: string };

