import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// membaca folder public
app.use(express.static(path.join(__dirname, 'public')));

// endpoint home
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// endpoint about
app.get('/about', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Tentang Saya',
        data: {
            nama: 'Fikri Rahmat',
            pendidikan: 'Teknik Elektro - Politeknik Negeri Padang',

            deskripsi: 'Mahasiswa Teknik Elektro yang memiliki minat pada bidang IoT, elektronika, mikrokontroler, dan embedded system.',

            bidang_minat: [
                'Internet of Things (IoT)',
                'Elektronika',
                'Embedded System',
                'Mikrokontroler'
            ],

            pengalaman: [
                'Sistem Alarm Keamanan Kotak Amal berbasis Sensor PIR',
                'Kontrol Motor DC menggunakan PID',
                'Pengembangan Sistem Embedded menggunakan Arduino dan ESP32'
            ],

            keahlian: [
                'Arduino',
                'ESP32',
                'Elektronika Dasar',
                'Sensor dan Aktuator'
            ],

            motto: 'Terus belajar, berkembang, dan menciptakan teknologi yang bermanfaat.'
        }
    });
});

// endpoint project
app.get('/project', (req, res) => {
    res.json({
        status: 'ok',
        project: [
            {
                nama_project: 'Alarm Keamanan Kotak Amal',
                teknologi: [
                    'ESP32',
                    'Sensor PIR',
                    'Buzzer'
                ],
                deskripsi: 'Sistem keamanan berbasis IoT yang aktif pada malam hari.'
            },

            {
                nama_project: 'Kontrol Motor DC PID',
                teknologi: [
                    'Arduino',
                    'Motor DC',
                    'Sensor Encoder'
                ],
                deskripsi: 'Mengontrol kecepatan motor DC menggunakan metode PID.'
            },

            {
                nama_project: 'Embedded System Project',
                teknologi: [
                    'Arduino',
                    'ESP32',
                    'Sensor'
                ],
                deskripsi: 'Pengembangan berbagai sistem embedded dan otomasi.'
            }
        ]
    });
});

// endpoint skill
app.get('/skill', (req, res) => {
    res.json({
        status: 'ok',
        skills: [
            'Arduino Programming',
            'ESP32 Programming',
            'IoT Development',
            'Elektronika Dasar'
        ]
    });
});

app.listen(5000, () => {
    console.log('Server berjalan di http://localhost:5000');
});