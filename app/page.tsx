import { 
  FaInfo, FaKey, FaGlobe, FaLock, FaDatabase, FaMobile, 
  FaBullseye, FaPhone, FaMapMarkerAlt, FaCog, FaBook, 
  FaBell, FaWifi, FaVolumeUp, FaBatteryThreeQuarters,
  FaClock, FaEye, FaTimes, FaCheck, FaEnvelope, FaExclamationTriangle
} from 'react-icons/fa';
export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white p-6">
          <h1 className="text-3xl font-bold text-center">นโยบายความเป็นส่วนตัว</h1>
          <h2 className="text-xl text-center mt-2 opacity-90">Muslim Plus Application</h2>
          <p className="text-center mt-2 opacity-80">อัพเดทล่าสุด: มกราคม 2026</p>
        </div>

        <div className="p-6">
          {/* Introduction */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaInfo className="text-blue-600" /> บทนำ
            </h3>
            <p className="text-gray-600 leading-relaxed">
              แอปพลิเคชัน Muslim Plus ให้ความสำคัญกับความเป็นส่วนตัวของผู้ใช้เป็นอย่างยิ่ง 
              เอกสารนี้อธิบายวิธีการเก็บรวบรวม ใช้ และปกป้องข้อมูลส่วนตัวของคุณ
            </p>
          </section>

          {/* Data Collection */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaKey className="text-blue-600" /> การเก็บและใช้ข้อมูล
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-lg text-blue-800 mb-3">ข้อมูลที่เราเก็บ</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <FaMapMarkerAlt className="text-blue-600 mr-2 mt-1" />
                    <span><strong>ตำแหน่งภูมิศาสตร์:</strong> ใช้สำหรับคำนวณเวลาละหมาด, ทิศกิบละห์, และค้นหาสถานที่</span>
                  </li>
                  <li className="flex items-start">
                    <FaCog className="text-blue-600 mr-2 mt-1" />
                    <span><strong>การตั้งค่าแอป:</strong> เก็บในเครื่องผ่าน SharedPreferences</span>
                  </li>
                  <li className="flex items-start">
                    <FaBook className="text-blue-600 mr-2 mt-1" />
                    <span><strong>Bookmarks อัลกุรอาน:</strong> เก็บในเครื่อง</span>
                  </li>
                  <li className="flex items-start">
                    <FaBell className="text-blue-600 mr-2 mt-1" />
                    <span><strong>การตั้งค่าการแจ้งเตือน:</strong> เก็บในเครื่อง</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <h4 className="font-bold text-lg text-gray-800 mb-3">ข้อมูลที่เราไม่เก็บ</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <FaTimes className="text-gray-600 mr-2" />
                    <span>ประวัติการใช้งาน</span>
                  </li>
                  <li className="flex items-center">
                    <FaTimes className="text-gray-600 mr-2" />
                    <span>ข้อมูลส่วนตัวเพื่อการค้า</span>
                  </li>
                  <li className="flex items-center">
                    <FaTimes className="text-gray-600 mr-2" />
                    <span>Analytics หรือ Tracking</span>
                  </li>
                  <li className="flex items-center">
                    <FaTimes className="text-gray-600 mr-2" />
                    <span>ข้อมูลส่วนตัวใดๆ</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Third-party Services */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaGlobe className="text-blue-600" /> บริการออนไลน์ที่ใช้
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">APIs ภายนอก</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• <strong>Aladhan API:</strong> เวลาละหมาดสากล</li>
                  <li>• <strong>Open-Meteo API:</strong> ข้อมูลสภาพอากาศ</li>
                  <li>• <strong>Google Places API:</strong> ค้นหามัสยิดและร้านฮาลาล</li>
                  <li>• <strong>Google Maps:</strong> แสดงแผนที่</li>
                  <li>• <strong>Supabase:</strong> ฐานข้อมูลสาธารณะ</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">ข้อมูลที่ส่งไป APIs</h4>
                <p className="text-sm text-gray-700">
                  <FaExclamationTriangle className="text-blue-600 inline mr-1" /> เฉพาะพิกัด GPS เท่านั้น และเฉพาะเมื่อใช้ฟีเจอร์ที่ต้องการตำแหน่ง
                  <br />
                  <FaCheck className="text-blue-600 inline mr-1" /> ไม่ส่งข้อมูลส่วนตัวอื่นใดๆ
                </p>
              </div>
            </div>
          </section>

          {/* Permissions */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaLock className="text-blue-600" /> สิทธิ์การเข้าถึง
            </h3>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-blue-800 mb-3">สิทธิ์ที่ขอใช้</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li><FaMapMarkerAlt className="inline text-blue-600 mr-1" /> <strong>ตำแหน่ง:</strong> เวลาละหมาด, ทิศกิบละห์</li>
                    <li><FaWifi className="inline text-blue-600 mr-1" /> <strong>อินเทอร์เน็ต:</strong> APIs, แผนที่</li>
                    <li><FaBell className="inline text-blue-600 mr-1" /> <strong>การแจ้งเตือน:</strong> เตือนเวลาละหมาด</li>
                    <li><FaMobile className="inline text-blue-600 mr-1" /> <strong>การสั่น:</strong> การแจ้งเตือน</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-blue-800 mb-3">สิทธิ์เพิ่มเติม</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li><FaVolumeUp className="inline text-blue-600 mr-1" /> <strong>เสียง:</strong> เล่นเสียงอะซาน</li>
                    <li><FaBatteryThreeQuarters className="inline text-blue-600 mr-1" /> <strong>Battery Optimization:</strong> ทำงานในพื้นหลัง</li>
                    <li><FaClock className="inline text-blue-600 mr-1" /> <strong>Exact Alarm:</strong> ตั้งเตือนแม่นยำ</li>
                    <li><FaEye className="inline text-blue-600 mr-1" /> <strong>Wake Lock:</strong> ปลุกเครื่องเพื่อแจ้งเตือน</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Data Storage */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaDatabase className="text-blue-600" /> การจัดเก็บข้อมูล
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">Local Storage (ในเครื่อง)</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> SharedPreferences - การตั้งค่าและ bookmarks</li>
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> Cache - รูปภาพและข้อมูลชั่วคราว</li>
                  <li><FaTimes className="inline text-gray-600 mr-1" /> ไม่มี SQLite หรือฐานข้อมูลอื่น</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">Cloud Database (Supabase)</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> ร้านอาหารฮาลาล - ข้อมูลสาธารณะ</li>
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> ประกาศชุมชน - ข้อมูลสาธารณะ</li>
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> โฆษณา/รูปภาพ - เนื้อหาสาธารณะ</li>
                  <li><FaCheck className="inline text-blue-600 mr-1" /> ไม่เก็บข้อมูลผู้ใช้ส่วนตัว</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Offline Features */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaMobile className="text-blue-600" /> คุณสมบัติออฟไลน์
            </h3>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-blue-800 font-semibold mb-3">ฟีเจอร์ที่ทำงานแบบออฟไลน์ (ไม่ต้องใช้อินเทอร์เน็ต)</p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700">
                  <li><FaBook className="inline text-blue-600 mr-1" /> อัลกุรอาน และการแปล</li>
                  <li><FaBook className="inline text-blue-600 mr-1" /> ดุอา และอัซการ</li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> เครื่องคิดเลข</li>
                  <li><FaBook className="inline text-blue-600 mr-1" /> ทัสบีห์ และ 99 นามอัลลอฮ์</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Usage Purpose */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaBullseye className="text-blue-600" /> วัตถุประสงค์การใช้ข้อมูล
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">เราใช้ข้อมูลเพื่อ</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><FaClock className="inline text-blue-600 mr-1" /> คำนวณเวลาละหมาดตามตำแหน่ง</li>
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> คำนวณทิศทางไปมักกะห์</li>
                  <li><FaMapMarkerAlt className="inline text-blue-600 mr-1" /> ค้นหามัสยิดและร้านฮาลาลใกล้เคียง</li>
                  <li><FaDatabase className="inline text-blue-600 mr-1" /> แสดงสภาพอากาศสำหรับการละหมาด</li>
                  <li><FaBell className="inline text-blue-600 mr-1" /> ส่งการแจ้งเตือนเวลาละหมาด</li>
                </ul>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">เราไม่ใช้ข้อมูลเพื่อ</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><FaTimes className="inline text-gray-600 mr-1" /> โฆษณาเป้าหมาย</li>
                  <li><FaTimes className="inline text-gray-600 mr-1" /> การติดตามพฤติกรรม</li>
                  <li><FaTimes className="inline text-gray-600 mr-1" /> การขายข้อมูล</li>
                  <li><FaTimes className="inline text-gray-600 mr-1" /> Analytics ส่วนตัว</li>
                  <li><FaTimes className="inline text-gray-600 mr-1" /> การทำกำไรจากข้อมูลส่วนตัว</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2">
              <FaPhone className="text-blue-600" /> ติดต่อเรา
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">
                หากคุณมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้ กรุณาติดต่อเราผ่าน:
              </p>
              <div className="mt-3 space-y-1 text-gray-600">
                <p className="flex items-center gap-2"><FaEnvelope className="text-blue-500" /> อีเมล: anas.aouming@gmail.com</p>
                <p className="flex items-center gap-2"><FaMobile className="text-green-500" /> แอปพลิเคชัน: ส่วนการตั้งค่า {'>'}  ติดต่อเรา</p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-gray-500 text-sm border-t pt-4">
            <p>© 2026 Muslim Plus Application. สงวนสิทธิ์ทั้งหมด</p>
            <p className="mt-1">เอกสารนี้อัพเดทล่าสุดเมื่อ มกราคม 2026</p>
          </footer>
        </div>
      </div>
    </div>
  );
}