import { useState } from 'react';
import { resortData } from '../../data/resort';
import GoldIcon from '../common/GoldIcon';
import styles from './ResortPolicies.module.css';

export default function ResortPolicies() {
  const [activeTab, setActiveTab] = useState('rules'); // 'rules' | 'kids' | 'cancellation' | 'contacts'

  return (
    <div className={styles.policiesWrapper}>
      <div className={styles.header}>
        <div className={styles.eyebrowWrapper}>
          <span className={styles.goldLine} />
          <span className={styles.eyebrow}>Guest Guidelines</span>
          <span className={styles.goldLine} />
        </div>
        <h3 className={styles.title}>Resort Policies & Booking Details</h3>
        <p className={styles.subtitle}>
          Essential information on child tariff, cancellation schedule, safety guidelines, and direct resort contacts.
        </p>
      </div>

      {/* Policy Navigation Tabs */}
      <div className={styles.tabsRow} role="tablist" aria-label="Resort Policy Tabs">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'rules'}
          className={`${styles.tabBtn} ${activeTab === 'rules' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          <span className={styles.tabIcon}><GoldIcon name="rules" size={16} /></span>
          <span>Important Rules & Notes</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'kids'}
          className={`${styles.tabBtn} ${activeTab === 'kids' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('kids')}
        >
          <span className={styles.tabIcon}><GoldIcon name="kids" size={16} /></span>
          <span>Kids Policy</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'cancellation'}
          className={`${styles.tabBtn} ${activeTab === 'cancellation' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('cancellation')}
        >
          <span className={styles.tabIcon}><GoldIcon name="calendar" size={16} /></span>
          <span>Cancellation Policy</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'contacts'}
          className={`${styles.tabBtn} ${activeTab === 'contacts' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          <span className={styles.tabIcon}><GoldIcon name="phone" size={16} /></span>
          <span>Direct Contacts</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className={styles.tabContent}>
        {/* TAB 1: Important Notes (All 9 points from resort) */}
        {activeTab === 'rules' && (
          <div className={styles.rulesGrid}>
            {resortData.importantNotes.map((note, idx) => (
              <div key={idx} className={styles.ruleCard}>
                <div className={styles.ruleHeader}>
                  <span className={styles.ruleIcon}><GoldIcon name={note.icon} size={18} /></span>
                  <h4 className={styles.ruleTitle}>{note.title}</h4>
                </div>
                <p className={styles.ruleDesc}>{note.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Kids Policy */}
        {activeTab === 'kids' && (
          <div className={styles.kidsWrapper}>
            <div className={styles.kidsCardsRow}>
              {resortData.kidsPolicy.map((item, idx) => (
                <div key={idx} className={styles.kidsCard}>
                  <span className={styles.kidsBadge}>Age Tier 0{idx + 1}</span>
                  <h4 className={styles.kidsAge}>{item.age}</h4>
                  <div className={styles.kidsRate}>{item.rate}</div>
                  <p className={styles.kidsDetail}>{item.detail}</p>
                </div>
              ))}
            </div>

            <div className={styles.importantCallout}>
              <span className={styles.calloutIcon}><GoldIcon name="id" size={22} /></span>
              <div>
                <strong>Compulsory Kids Identification:</strong> Guests accompanying children must carry valid kids ID proof (Aadhaar / birth certificate / school ID) at check-in.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Cancellation Policy */}
        {activeTab === 'cancellation' && (
          <div className={styles.cancellationWrapper}>
            <div className={styles.cancellationGrid}>
              {resortData.cancellationPolicy.map((policy, idx) => (
                <div key={idx} className={styles.cancelCard}>
                  <div className={styles.cancelPeriodRow}>
                    <span className={styles.cancelBullet}>•</span>
                    <h4 className={styles.cancelPeriod}>{policy.period}</h4>
                  </div>
                  <div className={styles.cancelFee}>{policy.charge}</div>
                  <span className={styles.cancelDetail}>{policy.detail}</span>
                </div>
              ))}
            </div>

            <div className={styles.advanceCallout}>
              <span className={styles.calloutIcon}><GoldIcon name="card" size={22} /></span>
              <div>
                <strong>Payment Schedule:</strong> 50% advance required to confirm booking. The remaining 50% balance must be cleared upon check-in at the resort stay.
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Direct Contacts */}
        {activeTab === 'contacts' && (
          <div className={styles.contactsWrapper}>
            <div className={styles.contactsGrid}>
              <div className={styles.contactPersonCard}>
                <span className={styles.contactRole}>Resort Office</span>
                <h4 className={styles.contactName}>Palaka Reservations Desk</h4>
                <a href={`tel:${resortData.contacts.office.phone}`} className={styles.contactPhoneBtn}>
                  <GoldIcon name="phone" size={15} style={{ marginRight: '6px' }} /> Call {resortData.contacts.office.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${resortData.contacts.office.whatsapp}?text=Hi%20Palaka%20Resorts!%20I%20would%20like%20to%20enquire%20about%20booking.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactWhatsappBtn}
                >
                  <GoldIcon name="whatsapp" size={15} style={{ marginRight: '6px' }} /> WhatsApp Office
                </a>
              </div>

              <div className={styles.contactPersonCard}>
                <span className={styles.contactRole}>Contact Person at Resort</span>
                <h4 className={styles.contactName}>{resortData.contacts.manager.name}</h4>
                <a href={`tel:${resortData.contacts.manager.phone}`} className={styles.contactPhoneBtn}>
                  <GoldIcon name="phone" size={15} style={{ marginRight: '6px' }} /> Call {resortData.contacts.manager.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${resortData.contacts.manager.whatsapp}?text=Hi%20Mr.%20Bhaskar!%20I%20would%20like%20to%20enquire%20about%20staying%20at%20Palaka%20Resorts.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactWhatsappBtn}
                >
                  <GoldIcon name="whatsapp" size={15} style={{ marginRight: '6px' }} /> WhatsApp Mr. Bhaskar
                </a>
              </div>
            </div>

            <div className={styles.mapLinkBox}>
              <div className={styles.mapLinkInfo}>
                <span className={styles.mapIcon}><GoldIcon name="location" size={18} /></span>
                <div>
                  <strong>Location Link:</strong> Sri Ramadevara Dam, Kattebelaguli, Holenarasipura near Hassan
                </div>
              </div>
              <a
                href={resortData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.openMapBtn}
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
