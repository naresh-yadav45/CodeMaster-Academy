import type { Lang } from './types';

export type VKind = 'Video' | 'Playlist' | 'Full Course';
export type VCat = 'Complete Beginner Courses' | 'Topic-wise Video Lectures' | 'Full Course Playlists' | 'Intermediate Tutorials' | 'Advanced Tutorials' | 'Practical Project Tutorials' | 'DSA Video Courses' | 'Interview Preparation Lectures';
export interface Video {
  id: string;              // YouTube video id, or playlist id when kind === 'Playlist'
  kind: VKind; title: string; channel: string; lang: Lang | 'general'; topic?: string;
  teach: 'English' | 'Hindi'; level: 'Beginner' | 'Intermediate' | 'Advanced'; cat: VCat; duration?: string; instructor?: string;
  dsa?: boolean;
}
// Every entry below was checked against a public page that names the exact YouTube video/playlist ID.
// Durations are shown only where a source listed them. Add new resources here; no UI code needs to change.
const V = (v: Video) => v;
export const videos: Video[] = [
  V({ id: 'KJgsSFOSQv0', kind: 'Full Course', title: 'C Programming Tutorial for Beginners', channel: 'freeCodeCamp.org', instructor: 'Mike Dane', lang: 'c', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '3:46:13' }),
  V({ id: '87SH2Cn0s9A', kind: 'Full Course', title: 'C Programming Full Course for Beginners', channel: 'Bro Code', lang: 'c', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses' }),
  V({ id: 'MIL2BK02X8A', kind: 'Video', title: 'Pointers in C for Absolute Beginners – Full Course', channel: 'freeCodeCamp.org', instructor: 'Jalal Bounaim', lang: 'c', topic: 'pointers', teach: 'English', level: 'Beginner', cat: 'Topic-wise Video Lectures', duration: '2:04:29' }),
  V({ id: 'PaPN51Mm5qQ', kind: 'Full Course', title: 'Learn C Programming and OOP with Dr. Chuck [feat. classic book by Kernighan and Ritchie]', channel: 'freeCodeCamp.org', instructor: 'Dr. Charles Severance', lang: 'c', teach: 'English', level: 'Intermediate', cat: 'Intermediate Tutorials', duration: '18:35:19' }),
  V({ id: 'PLu0W_9lII9aiXlHcLx-mDH1Qul38wD3aR', kind: 'Playlist', title: 'C Language Complete Course In Hindi', channel: 'CodeWithHarry', lang: 'c', teach: 'Hindi', level: 'Beginner', cat: 'Full Course Playlists' }),
  V({ id: 'vLnPwxZdW4Y', kind: 'Full Course', title: 'C++ Tutorial for Beginners - Full Course', channel: 'freeCodeCamp.org', instructor: 'Mike Dane', lang: 'cpp', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '4:01:18' }),
  V({ id: 'A74TOX803D0', kind: 'Full Course', title: 'Java Programming for Beginners – Full Course', channel: 'freeCodeCamp.org', lang: 'java', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '4:11:00' }),
  V({ id: 'GoXwIVyNvX0', kind: 'Full Course', title: 'Intro to Java Programming - Course for Absolute Beginners', channel: 'freeCodeCamp.org', lang: 'java', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '3:48:24' }),
  V({ id: '7WiJGTPuVeU', kind: 'Video', title: 'Java Beginner Course - Get Started Coding with Java!', channel: 'freeCodeCamp.org', lang: 'java', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '1:35:55' }),
  V({ id: 'GdzRzWymT4c', kind: 'Video', title: 'Java Basics – Crash Course', channel: 'freeCodeCamp.org', lang: 'java', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '3:36:13' }),
  V({ id: 'grEKMHGYyns', kind: 'Full Course', title: 'Learn Java 8 - Full Tutorial for Beginners', channel: 'freeCodeCamp.org', lang: 'java', teach: 'English', level: 'Intermediate', cat: 'Intermediate Tutorials', duration: '9:32:32' }),
  V({ id: 'eWRfhZUzrAc', kind: 'Full Course', title: 'Python for Beginners – Full Course [Programming Tutorial]', channel: 'freeCodeCamp.org', instructor: 'Beau Carnes', lang: 'python', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '4:40:00' }),
  V({ id: 'rfscVS0vtbw', kind: 'Full Course', title: 'Learn Python - Full Course for Beginners [Tutorial]', channel: 'freeCodeCamp.org', instructor: 'Mike Dane', lang: 'python', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses' }),
  V({ id: '8124kv-632k', kind: 'Full Course', title: 'Python Tutorial for Beginners', channel: 'freeCodeCamp.org', instructor: 'Bobby Stearman', lang: 'python', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '2:52:13' }),
  V({ id: 'qwAFL1597eM', kind: 'Full Course', title: 'Python Tutorial for Beginners (with mini-projects)', channel: 'freeCodeCamp.org', lang: 'python', teach: 'English', level: 'Beginner', cat: 'Practical Project Tutorials', duration: '8:41:53' }),
  V({ id: 'jH85McHenvw', kind: 'Full Course', title: 'Learn Python by Thinking in Types - Full Course', channel: 'freeCodeCamp.org', lang: 'python', teach: 'English', level: 'Intermediate', cat: 'Intermediate Tutorials', duration: '9:15:32' }),
  V({ id: 'gfDE2a7MKjA', kind: 'Full Course', title: 'Python Tutorial For Beginners In Hindi (With Notes)', channel: 'CodeWithHarry', lang: 'python', teach: 'Hindi', level: 'Beginner', cat: 'Complete Beginner Courses' }),
  V({ id: 'ihk_Xglr164', kind: 'Video', title: 'Learn Python In One Video', channel: 'CodeWithHarry', lang: 'python', teach: 'Hindi', level: 'Beginner', cat: 'Complete Beginner Courses' }),
  V({ id: 'PLu0W_9lII9agICnT8t4iYVSZ3eykIAOME', kind: 'Playlist', title: 'Python Complete Course In Hindi', channel: 'CodeWithHarry', lang: 'python', teach: 'Hindi', level: 'Beginner', cat: 'Full Course Playlists' }),
  V({ id: 'Zi-Q0t4gMC8', kind: 'Full Course', title: 'JavaScript Course for Beginners 2024', channel: 'freeCodeCamp.org', lang: 'javascript', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '3:35:37' }),
  V({ id: '_y9oxzTGERs', kind: 'Full Course', title: 'Introduction to JavaScript', channel: 'freeCodeCamp.org', lang: 'javascript', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '1:06:56' }),
  V({ id: 'ec8vSKJuZTk', kind: 'Full Course', title: 'Learn JavaScript by Building 7 Games - Full Course', channel: 'freeCodeCamp.org', instructor: 'Ania Kubów', lang: 'javascript', teach: 'English', level: 'Beginner', cat: 'Practical Project Tutorials', duration: '4:51:31' }),
  V({ id: 'x7u2c0DhWEU', kind: 'Full Course', title: 'Think Like the JavaScript Engine', channel: 'freeCodeCamp.org', lang: 'javascript', teach: 'English', level: 'Advanced', cat: 'Advanced Tutorials', duration: 'about 5 hours' }),
  V({ id: 'PLWKjhJtqVAbk2qRZtWSzCIN38JC_NdhW5', kind: 'Playlist', title: 'JavaScript Basics', channel: 'freeCodeCamp.org', lang: 'javascript', teach: 'English', level: 'Beginner', cat: 'Full Course Playlists' }),
  V({ id: 'PLWKjhJtqVAbljtmmeS0c-CEl2LdE-eR_F', kind: 'Playlist', title: 'ES6', channel: 'freeCodeCamp.org', lang: 'javascript', teach: 'English', level: 'Intermediate', cat: 'Full Course Playlists' }),
  V({ id: 'PLu0W_9lII9ajyk081To1Cbt2eI5913SsL', kind: 'Playlist', title: 'JavaScript Complete Course In Hindi', channel: 'CodeWithHarry', lang: 'javascript', teach: 'Hindi', level: 'Beginner', cat: 'Full Course Playlists' }),
  V({ id: 'onbBV0uFVpo', kind: 'Video', title: 'Learn JavaScript in One Video', channel: 'CodeWithHarry', lang: 'javascript', teach: 'Hindi', level: 'Beginner', cat: 'Complete Beginner Courses' }),
  V({ id: 'SpwzRDUQ1GI', kind: 'Full Course', title: 'Learn TypeScript - Full Course for Beginners', channel: 'freeCodeCamp.org', instructor: 'Bob Ziroll (Scrimba)', lang: 'typescript', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '2:06:12' }),
  V({ id: '30LWjhZzg50', kind: 'Full Course', title: 'Learn TypeScript – Full Tutorial', channel: 'freeCodeCamp.org', instructor: 'Hitesh Choudhary', lang: 'typescript', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: '4:46:25' }),
  V({ id: 'JHEB7RhJG1Y', kind: 'Full Course', title: 'Practical TypeScript – Course for Beginners', channel: 'freeCodeCamp.org', instructor: 'John Smilga', lang: 'typescript', teach: 'English', level: 'Intermediate', cat: 'Practical Project Tutorials', duration: '9:34:51' }),
  V({ id: 'ZvZ7gvcmPmI', kind: 'Video', title: 'Learn TypeScript in 1 Hour', channel: 'freeCodeCamp.org', lang: 'typescript', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: 'about 1 hour' }),
  V({ id: 'FJDVKeh7RJI', kind: 'Full Course', title: 'React & TypeScript - Course for Beginners', channel: 'freeCodeCamp.org', instructor: 'Roadside Coder', lang: 'typescript', teach: 'English', level: 'Intermediate', cat: 'Practical Project Tutorials', duration: '1:32:59' }),
  V({ id: 'pkYVOmU3MgA', kind: 'Full Course', title: 'Data Structures and Algorithms in Python - Full Course for Beginners', channel: 'freeCodeCamp.org', lang: 'python', teach: 'English', level: 'Intermediate', cat: 'DSA Video Courses', duration: '12:30:50', dsa: true }),
  V({ id: 'gmuTjeQUbTM', kind: 'Full Course', title: 'Harvard CS50 2026 – Free Computer Science University Course', channel: 'freeCodeCamp.org (Harvard CS50)', lang: 'general', teach: 'English', level: 'Beginner', cat: 'Complete Beginner Courses', duration: 'about 25 hours' }),
];

export const vUrl = (v: Video) => v.kind === 'Playlist' ? `https://www.youtube.com/playlist?list=${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
export const vThumb = (v: Video) => v.kind === 'Playlist' ? null : `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
export const vEmbed = (v: Video) => v.kind === 'Playlist' ? `https://www.youtube-nocookie.com/embed/videoseries?list=${v.id}` : `https://www.youtube-nocookie.com/embed/${v.id}`;
export const ytSearch = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
export const vCats: VCat[] = ['Complete Beginner Courses', 'Topic-wise Video Lectures', 'Full Course Playlists', 'Intermediate Tutorials', 'Advanced Tutorials', 'Practical Project Tutorials', 'DSA Video Courses', 'Interview Preparation Lectures'];
