// Nordic-only area (Crested Butte Nordic, CO) - no lifts at all, hence
// "no": { "lifts": true }. cbnordic.org/trails embeds the Nordic Pulse map
// (nordic-pulse.com/ski-areas/US/CO/Crested-Butte?embed=true), whose page
// server-renders the US-CO-CrestedButte data-npw feed into <script id="ng-state">;
// the shared parser reads it. The feed's statuses (open/closed/hazard) and
// levels (easy/intermediate/advanced) are all known to coerce() and
// normalizeLevel().
export { default } from '../../tools/nordic-pulse.js';
