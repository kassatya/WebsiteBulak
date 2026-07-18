import { useSiteData } from '../context/SiteDataContext';

function getCallLink(number) {
  if (!number) return '#';
  const cleanNumber = number.replace(/[^0-9]/g, '');
  // Jika diawali 62 atau 08 dan panjangnya > 8, anggap nomor HP/WA
  if ((cleanNumber.startsWith('62') || cleanNumber.startsWith('08')) && cleanNumber.length > 8) {
    const waNumber = cleanNumber.startsWith('08') ? '62' + cleanNumber.slice(1) : cleanNumber;
    return `https://wa.me/${waNumber}`;
  }
  // Nomor telepon kabel/lokal
  return `tel:${cleanNumber}`;
}

function isWhatsApp(number) {
  if (!number) return false;
  const cleanNumber = number.replace(/[^0-9]/g, '');
  return (cleanNumber.startsWith('62') || cleanNumber.startsWith('08')) && cleanNumber.length > 8;
}

export default function EmergencyContacts() {
  const { emergencyContacts, loading } = useSiteData();

  if (!loading && (!emergencyContacts || emergencyContacts.length === 0)) return null;

  return (
    <section id="kontak-darurat" className="py-16 md:py-24 bg-warm-50 border-b border-warm-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mb-12">
          <p className="text-xs text-red-600 font-semibold uppercase tracking-widest mb-2">
            Layanan Tanggap Darurat &amp; Warga
          </p>
          <h2 className="text-2xl md:text-[1.7rem] font-semibold text-leaf-900">
            Nomor Darurat &amp; Penting
          </h2>
        </div>

        {/* Warning Alert Banner */}
        <div className="bg-red-50 border-l-4 border-red-500 rounded-r-xl p-5 mb-10 shadow-sm flex items-start gap-4">
          <svg className="w-6 h-6 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
          <div>
            <h4 className="text-sm font-semibold text-red-800 mb-1">
              Catatan Penting Layanan Darurat
            </h4>
            <p className="text-xs text-red-700/85 leading-relaxed font-light">
              Gunakan nomor darurat ini secara bijak saat terjadi situasi kritis, bencana alam, gangguan keamanan, atau kebutuhan layanan publik mendesak di sekitar wilayah padukuhan.
            </p>
          </div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-xl p-6 border border-warm-200 space-y-3 h-[180px]">
                  <div className="h-6 bg-warm-200 rounded w-16" />
                  <div className="h-5 bg-warm-200 rounded w-3/4" />
                  <div className="h-3 bg-warm-100 rounded w-full" />
                  <div className="h-10 bg-warm-200 rounded-lg w-full mt-auto" />
                </div>
              ))
            : emergencyContacts.map((contact) => {
                const isWa = isWhatsApp(contact.number);
                const callUrl = getCallLink(contact.number);
                const isEmergency = contact.category.toLowerCase() === 'darurat' || contact.category.toLowerCase() === 'kesehatan';

                return (
                  <div
                    key={contact.id}
                    className="bg-white rounded-xl p-6 border border-warm-200 hover:shadow-md transition-shadow duration-200 flex flex-col h-full"
                  >
                    {/* Category Badge */}
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium self-start mb-3 ${
                        isEmergency
                          ? 'bg-red-50 text-red-700 border border-red-100'
                          : 'bg-leaf-50 text-leaf-700 border border-leaf-100'
                      }`}
                    >
                      {contact.category}
                    </span>

                    {/* Name */}
                    <h3 className="text-[15px] font-semibold text-gray-800 mb-1.5 leading-snug">
                      {contact.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-gray-400 font-light leading-relaxed mb-6 flex-1">
                      {contact.description}
                    </p>

                    {/* Button action */}
                    <a
                      href={callUrl}
                      target={isWa ? '_blank' : '_self'}
                      rel={isWa ? 'noopener noreferrer' : ''}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                        isWa
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-leaf-600 hover:bg-leaf-700 text-white'
                      }`}
                    >
                      {isWa ? (
                        /* WhatsApp Icon */
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      ) : (
                        /* Phone Icon */
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.282-5.117-3.576-6.4-6.4l1.293-.97a2.25 2.25 0 00.417-1.173V6.963c-.124-.501-.574-.852-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      )}
                      <span>{isWa ? 'WhatsApp' : 'Telepon'}</span>
                    </a>
                  </div>
                );
              })}
        </div>

      </div>
    </section>
  );
}
