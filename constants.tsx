
import React from 'react';

export const CodcallLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 6C8.68629 6 6 8.68629 6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 9C13.3431 9 12 10.3431 12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const WaveIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 100 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="10" width="4" height="4" rx="2" fill="currentColor"/>
        <rect x="8" y="7" width="4" height="10" rx="2" fill="currentColor"/>
        <rect x="16" y="2" width="4" height="20" rx="2" fill="currentColor"/>
        <rect x="24" y="5" width="4" height="14" rx="2" fill="currentColor"/>
        <rect x="32" y="9" width="4" height="6" rx="2" fill="currentColor"/>
        <rect x="40" y="4" width="4" height="16" rx="2" fill="currentColor"/>
        <rect x="48" y="8" width="4" height="8" rx="2" fill="currentColor"/>
        <rect x="56" y="1" width="4" height="22" rx="2" fill="currentColor"/>
        <rect x="64" y="6" width="4" height="12" rx="2" fill="currentColor"/>
        <rect x="72" y="9" width="4" height="6" rx="2" fill="currentColor"/>
        <rect x="80" y="3" width="4" height="18" rx="2" fill="currentColor"/>
        <rect x="88" y="7" width="4" height="10" rx="2" fill="currentColor"/>
        <rect x="96" y="10" width="4" height="4" rx="2" fill="currentColor"/>
    </svg>
);

// New Professional Icons

export const MissionIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="missionGrad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0d3d69"/>
                <stop offset="1" stopColor="#16B9D1"/>
            </linearGradient>
        </defs>
        <rect x="8" y="8" width="48" height="48" rx="8" fill="white" stroke="#E0E0E0" strokeWidth="2"/>
        <path d="M44 32C44 38.6274 38.6274 44 32 44C25.3726 44 20 38.6274 20 32C20 25.3726 25.3726 20 32 20C38.6274 20 44 25.3726 44 32Z" fill="url(#missionGrad)"/>
        <path d="M32 26V38M32 26L28 30M32 26L36 30" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.0503 25.0503C25.0503 23.9457 25.9457 23.0503 27.0503 23.0503H29.0503" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="23" cy="23" r="2" fill="#16B9D1"/>
        <path d="M39 23H37C35.8954 23 35 23.8954 35 25V27" stroke="#0d3d69" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="41" cy="23" r="2" fill="#0d3d69"/>
        <path d="M41 39V37C41 35.8954 40.1046 35 39 35H37" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="41" cy="41" r="2" fill="#16B9D1"/>
         <path d="M23 39V37C23 35.8954 23.8954 35 25 35H27" stroke="#0d3d69" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="23" cy="41" r="2" fill="#0d3d69"/>
    </svg>
);

export const InstantVoiceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <mask id="cutout-mask-instant-connect">
                <rect width="100" height="100" fill="white"/>
                <path d="M55 20L39 52H49L42 80L61 48H51L55 20Z" fill="black" />
            </mask>
        </defs>
        <g mask="url(#cutout-mask-instant-connect)">
            <circle cx="50" cy="50" r="45" stroke="#0d3d69" strokeWidth="6"/>
            <circle cx="50" cy="50" r="37" stroke="#6C757D" strokeWidth="6"/>
            <circle cx="50" cy="50" r="29" stroke="#16B9D1" strokeWidth="6"/>
            <circle cx="50" cy="50" r="21" stroke="#16B9D1" strokeWidth="6"/>
        </g>
        <path d="M54.5 22.5L40 51.5H48L43 77.5L59 48.5H51L54.5 22.5Z" fill="#0d3d69" />
    </svg>
);

export const ClarityIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 45" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M29.5 35.5C29.5 35.5 24 39 22.5 30C21 21 27.5 16 27.5 16" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M22.5 30C22.5 30 19.5 27 21 21" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M27.5 16C27.5 16 25 12 29.5 9.5" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M29.5 9.5C31.5 8 32 16.299 32 16.299" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M34.5 35.5C34.5 35.5 40 39 41.5 30C43 21 36.5 16 36.5 16" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <path d="M41.5 30C41.5 30 44.5 27 43 21" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <path d="M36.5 16C36.5 16 39 12 34.5 9.5" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <path d="M34.5 9.5C32.5 8 32 16.299 32 16.299" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <path d="M32 18V21L29 24L35 27L29 30L32 33" stroke="#0d3d69" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48.5 20.5H41.5" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="50" cy="20.5" r="2.5" fill="#16B9D1"/>
        <path d="M45.5 29.5H38.5" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="47" cy="29.5" r="2.5" fill="#6C757D"/>
        <path d="M15.5 20.5H22.5" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="20.5" r="2.5" fill="#6C757D"/>
        <path d="M18.5 29.5H25.5" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="17" cy="29.5" r="2.5" fill="#16B9D1"/>
    </svg>
);

export const GlobalReachIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="22" stroke="#0d3d69" strokeWidth="2.5"/>
        <path d="M10 32H54" stroke="#0d3d69" strokeWidth="2.5"/>
        <ellipse cx="32" cy="32" rx="10" ry="22" stroke="#0d3d69" strokeWidth="2.5"/>
        <path d="M5 25C15 10 49 10 59 25" stroke="#16B9D1" strokeWidth="3" strokeLinecap="round"/>
        <path d="M50 20L59 25L55 29" stroke="#16B9D1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="8" cy="21" r="3" fill="#16B9D1"/>
        <circle cx="28" cy="11.5" r="3" fill="#6C757D"/>
        <path d="M59 39C49 54 15 54 5 39" stroke="#6C757D" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="56" cy="43" r="3" fill="#6C757D"/>
        <circle cx="36" cy="52.5" r="3" fill="#16B9D1"/>
    </svg>
);

export const PrivacyIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50.18 13.92C50.18 10.3 40.7 6 32 6C23.3 6 13.82 10.3 13.82 13.92V31.5C13.82 48.5 32 60 32 60C32 60 50.18 48.5 50.18 31.5V13.92Z" fill="#0d3d69"/>
        <rect x="27" y="32" width="10" height="7" rx="1" fill="white"/>
        <path d="M35 32V29C35 27.3431 33.6569 26 32 26C30.3431 26 29 27.3431 29 29V32" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M23 25H15M23 30H15M23 35H15" stroke="#16B9D1" strokeWidth="2.5"/>
        <circle cx="25" cy="25" r="2.5" fill="#16B9D1"/>
        <circle cx="25" cy="30" r="2.5" fill="#16B9D1"/>
        <circle cx="25" cy="35" r="2.5" fill="#16B9D1"/>
    </svg>
);

export const SeamlessExpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="seamlessGrad" x1="12.2" y1="51.8" x2="51.8" y2="12.2" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0d3d69"/>
                <stop offset="0.5" stopColor="#16B9D1"/>
                <stop offset="1" stopColor="#0d3d69"/>
            </linearGradient>
        </defs>
        <path d="M25.5,20.8c5.1-5.1,13.8-4,18.2,1.2c5.4,6.4,3.9,16.1-2.5,21.5c-5.4,4.5-13.6,4.5-18.9-0.3" stroke="#ADB5BD" strokeWidth="4" strokeLinecap="round"/>
        <path d="M38.5,43.2c-5.1,5.1-13.8,4-18.2-1.2c-5.4-6.4-3.9-16.1,2.5,21.5c5.4-4.5,13.6-4.5,18.9,0.3" stroke="#ADB5BD" strokeWidth="4" strokeLinecap="round"/>
        <path d="M25.5,20.8c5.1-5.1,13.8-4,18.2,1.2c5.4,6.4,3.9,16.1-2.5,21.5c-5.4,4.5-13.6,4.5-18.9-0.3" stroke="url(#seamlessGrad)" strokeWidth="8" strokeLinecap="round"/>
        <path d="M38.5,43.2c-5.1,5.1-13.8,4-18.2-1.2c-5.4-6.4-3.9-16.1,2.5,21.5c5.4-4.5,13.6-4.5,18.9,0.3" stroke="url(#seamlessGrad)" strokeWidth="8" strokeLinecap="round"/>
        <path d="M30 25L23 25M41 25L34 25M34 39L41 39M23 39L30 39" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="21" cy="25" r="2.5" fill="#6C757D"/>
        <circle cx="43" cy="25" r="2.5" fill="#6C757D"/>
        <circle cx="43" cy="39" r="2.5" fill="#16B9D1"/>
        <circle cx="21" cy="39" r="2.5" fill="#16B9D1"/>
    </svg>
);

export const AudioOptimizationIcon = (props: React.SVGProps<SVGSVGElement>) => (
   <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 52C20.9543 52 12 43.0457 12 32C12 20.9543 20.9543 12 32 12V52Z" fill="#0d3d69"/>
        <path d="M32 12C43.0457 12 52 20.9543 52 32C52 43.0457 43.0457 52 32 52V12Z" fill="#E0F7FA"/>
        <path d="M26 26H23V38H26V26Z" fill="white"/>
        <path d="M23 32L19 28V36L23 32Z" fill="white"/>
        <text x="38" y="38" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#0d3d69">AI</text>
        <path d="M48 25C48 23.8954 47.1046 23 46 23H42C40.8954 23 40 23.8954 40 25V27" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="48" cy="25" r="2" fill="#16B9D1"/>
        <path d="M38 31V35C38 36.1046 38.8954 37 40 37H44C45.1046 37 46 36.1046 46 35V33" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="38" cy="31" r="2" fill="#16B9D1"/>
        <circle cx="48" cy="41" r="2" fill="#16B9D1"/>
        <path d="M48 41H42" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="42" cy="41" r="2" fill="#16B9D1"/>
    </svg>
);

export const SmartDashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="28" width="8" height="16" rx="2" fill="#6C757D"/>
        <rect x="28" y="20" width="8" height="24" rx="2" fill="#16B9D1"/>
        <rect x="42" y="34" width="8" height="10" rx="2" fill="#0d3d69"/>
        <path d="M10 12H54C55.1046 12 56 12.8954 56 14V18H8V14C8 12.8954 8.89543 12 10 12Z" fill="#ADB5BD"/>
    </svg>
);

export const CrossDeviceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="48" height="48" rx="8" fill="white" stroke="#E0E0E0" strokeWidth="2"/>
        <path d="M14 20C14 18.8954 14.8954 18 16 18H38C39.1046 18 40 18.8954 40 20V36H14V20Z" fill="#0d3d69"/>
        <path d="M22 36V40" stroke="#0d3d69" strokeWidth="2"/>
        <path d="M18 40H36" stroke="#0d3d69" strokeWidth="2"/>
        <rect x="29" y="28" width="20" height="18" rx="2" fill="#0d3d69"/>
        <rect x="30" y="29" width="18" height="14" rx="1" fill="#16B9D1"/>
        <rect x="44" y="24" width="10" height="16" rx="2" fill="#0d3d69"/>
        <rect x="45" y="25" width="8" height="14" rx="1" fill="#16B9D1"/>
        <rect x="50" y="32" width="6" height="12" rx="1.5" fill="#0d3d69"/>
        <rect x="50.5" y="32.5" width="5" height="11" rx="1" fill="#16B9D1"/>
        <path d="M26 26C20.4772 26 16 30.4772 16 36" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="26" cy="26" r="2" fill="#16B9D1"/>
        <circle cx="16" cy="36" r="2" fill="#16B9D1"/>
        <path d="M42 24C42 19.5817 45.5817 16 50 16" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="42" cy="24" r="2" fill="#16B9D1"/>
        <circle cx="50" cy="16" r="2" fill="#16B9D1"/>
        <path d="M38 44C43.5228 44 48 39.5228 48 34" stroke="#16B9D1" strokeWidth="2"/>
        <circle cx="38" cy="44" r="2" fill="#16B9D1"/>
        <circle cx="48" cy="34" r="2" fill="#16B9D1"/>
    </svg>
);

export const HumanCenteredIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 34C39.732 34 46 27.732 46 20C46 12.268 39.732 6 32 6C24.268 6 18 12.268 18 20C18 27.732 24.268 34 32 34Z" stroke="#6C757D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48 58C48 48.0589 40.8366 40 32 40C23.1634 40 16 48.0589 16 58" stroke="#6C757D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32.001 35.5285C30.2312 33.7225 27.5097 33.6845 25.7037 35.4905C23.8977 37.2965 23.8597 40.0185 25.6657 41.8245L31.5317 47.6905C31.7821 47.9409 32.2199 47.9409 32.4703 47.6905L38.3363 41.8245C40.1423 40.0185 40.1043 37.2965 38.2983 35.4905C36.4923 33.6845 33.7708 33.7225 32.001 35.5285Z" fill="#16B9D1"/>
    </svg>
);

export const RealTimeInsightsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 48L22 38L32 44L42 30L52 36" stroke="#16B9D1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 48H52" stroke="#6C757D" strokeWidth="2"/>
        <circle cx="32" cy="20" r="10" stroke="#0d3d69" strokeWidth="2.5"/>
        <path d="M32 15V20H37" stroke="#0d3d69" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const VisionIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 12C18 12 6 32 6 32C6 32 18 52 32 52C46 52 58 32 58 32C58 32 46 12 32 12Z" stroke="#0d3d69" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="32" cy="32" r="12" fill="#16B9D1" stroke="#0d3d69" strokeWidth="2"/>
        <circle cx="32" cy="32" r="5" fill="white"/>
        <path d="M32 20V26M32 38V44M44 32H38M26 32H20" stroke="#16B9D1" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const JoinUsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="24" r="8" stroke="#0d3d69" strokeWidth="3"/>
        <path d="M42 54C42 45.1634 34.8366 38 26 38C17.1634 38 10 45.1634 10 54" stroke="#6C757D" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="46" cy="44" r="8" fill="#16B9D1"/>
        <path d="M46 40V48M42 44H50" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
);

export const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.001 4.52853C10.2312 2.72253 7.50973 2.68453 5.70373 4.49053C3.89773 6.29653 3.85973 9.01853 5.66573 10.8245L11.5317 16.6905C11.7821 16.9409 12.2199 16.9409 12.4703 16.6905L18.3363 10.8245C20.1423 9.01853 20.1043 6.29653 18.2983 4.49053C16.4923 2.68453 13.7708 2.72253 12.001 4.52853Z"/>
    </svg>
);
export const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.486 2 2 6.486 2 12C2 17.514 6.486 22 12 22C17.514 22 22 17.514 22 12C22 6.486 17.514 2 12 2ZM12 20C7.589 20 4 16.411 4 12C4 7.589 7.589 4 12 4C16.411 4 20 7.589 20 12C20 16.411 16.411 20 12 20Z"/>
        <path d="M13 7H11V13H17V11H13V7Z"/>
    </svg>
);
export const ChartBarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.75 3a.75.75 0 0 0-.75.75v16.5a.75.75 0 0 0 1.5 0V3.75a.75.75 0 0 0-.75-.75z" opacity="0.5"/>
        <path d="M12.75 6a.75.75 0 0 0-.75.75v13.5a.75.75 0 0 0 1.5 0V6.75a.75.75 0 0 0-.75-.75z" />
        <path d="M5.25 10.5a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0v-9a.75.75 0 0 1 .75-.75z" opacity="0.5"/>
    </svg>
);
export const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.5962 4.41797L13.125 3.375L12 2.25L10.875 3.375L10.4038 4.41797L9.36108 4.88916L10.4038 5.36035L10.875 6.40234L12 7.52734L13.125 6.40234L13.5962 5.36035L14.639 4.88916L13.5962 4.41797Z" opacity="0.5"/>
        <path d="M21.75 12L20.625 10.875L20.1538 9.83203L19.1111 10.3032L18.6399 11.346L17.5148 12L18.6399 12.654L19.1111 13.6968L20.1538 14.168L20.625 13.125L21.75 12Z" opacity="0.5"/>
        <path d="M14 19L13 17.5L12 19L11 17.5L10 19L9 17.5L8 19L7 17.5L6 19"/>
    </svg>
);
export const CheckCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.486 2 2 6.486 2 12C2 17.514 6.486 22 12 22C17.514 22 22 17.514 22 12C22 6.486 17.514 2 12 2ZM10.0012 16.4158L5.58716 12.0012L7.00116 10.5872L10.0012 13.5872L16.9998 6.58691L18.4138 8.00091L10.0012 16.4158Z"/>
    </svg>
);

export const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.1.22-1.9.28-.8.07-1.49.1-2.09.1L15 19c-2.19 0-3.8-.16-4.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L8 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.1-.22 1.9-.28.8-.07 1.49-.1 2.09-.1L15 5c2.19 0 3.8.16 4.83.44.9.25 1.48.83 1.73 1.73z"/>
    </svg>
);

export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z"/>
    </svg>
);

export const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/>
    </svg>
);

export const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

export const ThreadsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 6.118a8.382 8.382 0 0 1-11.412 9.132.75.75 0 0 1 .632-1.364 6.882 6.882 0 1 0-4.148-8.242.75.75 0 0 1-1.022-1.088A8.382 8.382 0 0 1 16.5 6.118Zm-4.072 2.89a.75.75 0 0 1 .494-1.402 3.632 3.632 0 1 1-3.632 3.632.75.75 0 0 1 1.402-.494 2.132 2.132 0 1 0 1.736-1.736Z"/>
    </svg>
);

export const LinkedInIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4s1.39.63 1.39 1.4v4.93h2.8zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
);

export const QuoteIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M6,17.5C6,19.99,8.01,22,10.5,22C12.99,22,15,19.99,15,17.5C15,15.01,12.99,13,10.5,13C8.01,13,6,15.01,6,17.5ZM2,17.5C2,12.81,5.81,9,10.5,9C11.56,9,12.55,9.23,13.43,9.65C14.53,8.08,16.14,7,18,7C18.28,7,18.55,7.03,18.82,7.08L17.97,5.55C16.16,2.4,12.87,1.21,9.71,3.03C5.16,5.66,4.86,11.59,9.03,14.58C8.2,14.83,7.43,15.19,6.72,15.65C4,13.92,2,15.54,2,17.5Z" />
    </svg>
);
