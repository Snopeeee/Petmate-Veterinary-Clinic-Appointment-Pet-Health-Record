import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const COLORS = {
  ink: '#193238',
  muted: '#6D8084',
  teal: '#197A73',
  tealDark: '#0D5E59',
  tealSoft: '#E7F6F2',
  orange: '#F28B52',
  orangeSoft: '#FFF1E8',
  violet: '#7A6CC9',
  violetSoft: '#F0EDFF',
  blue: '#4B87C5',
  blueSoft: '#EAF3FC',
  green: '#3C9A72',
  greenSoft: '#E8F7EF',
  red: '#D95D5D',
  redSoft: '#FCECEC',
  canvas: '#F6F8F7',
  white: '#FFFFFF',
  line: '#E3EAE8',
};

const PETS = [
  {
    id: 'mochi',
    name: 'Mochi',
    emoji: '🐶',
    breed: 'Shih Tzu',
    details: '3 years • Male • 6.2 kg',
    color: COLORS.orangeSoft,
    accent: COLORS.orange,
    status: 'Vaccines up to date',
  },
  {
    id: 'luna',
    name: 'Luna',
    emoji: '🐱',
    breed: 'Domestic Shorthair',
    details: '2 years • Female • 4.1 kg',
    color: COLORS.violetSoft,
    accent: COLORS.violet,
    status: '1 vaccine due soon',
  },
];

const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: 'home-heart' },
  { key: 'appointments', label: 'Visits', icon: 'calendar-month-outline' },
  { key: 'pets', label: 'Pets', icon: 'paw' },
  { key: 'records', label: 'Records', icon: 'file-document-multiple-outline' },
  { key: 'more', label: 'More', icon: 'dots-horizontal-circle-outline' },
];

const DETAIL_SCREENS = ['vaccines', 'payments', 'reports', 'settings'];

function Icon({ name, size = 22, color = COLORS.ink }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}

function BrandMark({ compact = false }) {
  return (
    <View style={styles.brandRow}>
      <View style={[styles.brandIcon, compact && styles.brandIconCompact]}>
        <Icon name="paw" size={compact ? 18 : 22} color={COLORS.white} />
      </View>
      <View>
        <Text style={[styles.brandName, compact && styles.brandNameCompact]}>PetMate</Text>
        {!compact && <Text style={styles.brandTagline}>Veterinary Clinic</Text>}
      </View>
    </View>
  );
}

function CircleButton({ icon, onPress, badge }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.circleButton, pressed && styles.pressed]}>
      <Icon name={icon} size={23} />
      {badge ? <View style={styles.notificationDot} /> : null}
    </Pressable>
  );
}

function ScreenHeader({ title, subtitle, onBack, actionIcon, onAction }) {
  return (
    <View style={styles.screenHeader}>
      {onBack ? <CircleButton icon="arrow-left" onPress={onBack} /> : null}
      <View style={styles.screenHeaderCopy}>
        <Text style={styles.screenTitle}>{title}</Text>
        {subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}
      </View>
      {actionIcon ? <CircleButton icon={actionIcon} onPress={onAction} /> : <View style={styles.headerSpacer} />}
    </View>
  );
}

function SectionHeader({ title, action, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable accessibilityRole="button" onPress={onAction} hitSlop={10}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function Pill({ label, tone = 'teal', icon }) {
  const toneStyles = {
    teal: [styles.pillTeal, COLORS.teal],
    orange: [styles.pillOrange, COLORS.orange],
    green: [styles.pillGreen, COLORS.green],
    red: [styles.pillRed, COLORS.red],
    violet: [styles.pillViolet, COLORS.violet],
  };
  const [containerStyle, textColor] = toneStyles[tone] || toneStyles.teal;
  return (
    <View style={[styles.pill, containerStyle]}>
      {icon ? <Icon name={icon} size={14} color={textColor} /> : null}
      <Text style={[styles.pillText, { color: textColor }]}>{label}</Text>
    </View>
  );
}

function PrimaryButton({ label, onPress, icon = 'arrow-right', compact = false, secondary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        compact && styles.primaryButtonCompact,
        secondary && styles.secondaryButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.primaryButtonText, secondary && styles.secondaryButtonText]}>{label}</Text>
      {icon ? <Icon name={icon} size={19} color={secondary ? COLORS.teal : COLORS.white} /> : null}
    </Pressable>
  );
}

function BottomNav({ active, onChange }) {
  return (
    <View style={styles.bottomNav}>
      {NAV_ITEMS.map((item) => {
        const selected = item.key === active || (item.key === 'more' && DETAIL_SCREENS.includes(active));
        return (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(item.key)}
            style={({ pressed }) => [styles.navItem, pressed && styles.pressed]}
          >
            <View style={[styles.navIconWrap, selected && styles.navIconWrapActive]}>
              <Icon name={item.icon} size={22} color={selected ? COLORS.teal : '#809093'} />
            </View>
            <Text style={[styles.navLabel, selected && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function HomeScreen({ onNavigate, onBook, onNotifications }) {
  const quickActions = [
    { label: 'Book visit', icon: 'calendar-plus', color: COLORS.tealSoft, accent: COLORS.teal, action: onBook },
    { label: 'Vaccines', icon: 'needle', color: COLORS.orangeSoft, accent: COLORS.orange, action: () => onNavigate('vaccines') },
    { label: 'Records', icon: 'file-document-heart-outline', color: COLORS.violetSoft, accent: COLORS.violet, action: () => onNavigate('records') },
    { label: 'Payments', icon: 'credit-card-outline', color: COLORS.blueSoft, accent: COLORS.blue, action: () => onNavigate('payments') },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.homeTopBar}>
        <BrandMark />
        <CircleButton icon="bell-outline" onPress={onNotifications} badge />
      </View>

      <View style={styles.greetingBlock}>
        <Text style={styles.eyebrow}>FRIDAY, AUGUST 21</Text>
        <Text style={styles.heroTitle}>Good afternoon, Mary! 👋</Text>
        <Text style={styles.heroSubtitle}>Here’s what’s happening with your pets.</Text>
      </View>

      <View style={styles.upcomingCard}>
        <View style={styles.upcomingGlow} />
        <View style={styles.cardTopRow}>
          <Pill label="Upcoming appointment" tone="green" icon="calendar-check" />
          <Icon name="dots-horizontal" size={23} color={COLORS.muted} />
        </View>
        <View style={styles.appointmentPetRow}>
          <View style={[styles.petAvatar, { backgroundColor: COLORS.orangeSoft }]}>
            <Text style={styles.petEmoji}>🐶</Text>
          </View>
          <View style={styles.flexOne}>
            <Text style={styles.cardTitle}>Mochi’s Wellness Exam</Text>
            <Text style={styles.cardMeta}>with Dr. Sofia Reyes</Text>
          </View>
        </View>
        <View style={styles.appointmentDetails}>
          <View style={styles.detailItem}>
            <Icon name="calendar-blank-outline" size={18} color={COLORS.teal} />
            <Text style={styles.detailText}>Aug 24</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="clock-outline" size={18} color={COLORS.teal} />
            <Text style={styles.detailText}>10:30 AM</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="map-marker-outline" size={18} color={COLORS.teal} />
            <Text style={styles.detailText}>Main Clinic</Text>
          </View>
        </View>
        <Pressable onPress={() => onNavigate('appointments')} style={({ pressed }) => [styles.cardLink, pressed && styles.pressed]}>
          <Text style={styles.cardLinkText}>View appointment</Text>
          <Icon name="arrow-right" size={18} color={COLORS.teal} />
        </Pressable>
      </View>

      <SectionHeader title="Quick actions" />
      <View style={styles.quickGrid}>
        {quickActions.map((item) => (
          <Pressable key={item.label} onPress={item.action} style={({ pressed }) => [styles.quickAction, pressed && styles.pressed]}>
            <View style={[styles.quickIcon, { backgroundColor: item.color }]}>
              <Icon name={item.icon} size={24} color={item.accent} />
            </View>
            <Text style={styles.quickLabel}>{item.label}</Text>
            <Icon name="chevron-right" size={19} color="#9AA8AA" />
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Health overview" action="See records" onAction={() => onNavigate('records')} />
      <View style={styles.metricRow}>
        <View style={styles.metricCard}>
          <View style={[styles.metricIcon, { backgroundColor: COLORS.greenSoft }]}>
            <Icon name="shield-check-outline" size={22} color={COLORS.green} />
          </View>
          <Text style={styles.metricValue}>5/6</Text>
          <Text style={styles.metricLabel}>Vaccines current</Text>
        </View>
        <View style={styles.metricCard}>
          <View style={[styles.metricIcon, { backgroundColor: COLORS.violetSoft }]}>
            <Icon name="file-document-check-outline" size={22} color={COLORS.violet} />
          </View>
          <Text style={styles.metricValue}>12</Text>
          <Text style={styles.metricLabel}>Health records</Text>
        </View>
      </View>

      <View style={styles.reminderCard}>
        <View style={styles.reminderIcon}>
          <Icon name="needle" size={25} color={COLORS.orange} />
        </View>
        <View style={styles.flexOne}>
          <Text style={styles.reminderLabel}>VACCINE REMINDER</Text>
          <Text style={styles.reminderTitle}>Luna’s FVRCP booster</Text>
          <Text style={styles.reminderMeta}>Due in 12 days • September 2</Text>
        </View>
        <Pressable onPress={() => onNavigate('vaccines')} hitSlop={10}>
          <Icon name="chevron-right" size={24} color={COLORS.orange} />
        </Pressable>
      </View>
    </ScrollView>
  );
}

function AppointmentsScreen({ onBook }) {
  const [selectedDate, setSelectedDate] = useState('24');
  const dates = [
    { day: 'FRI', date: '21' },
    { day: 'SAT', date: '22' },
    { day: 'SUN', date: '23' },
    { day: 'MON', date: '24' },
    { day: 'TUE', date: '25' },
  ];
  const visits = [
    { time: '10:30 AM', title: 'Wellness Exam', pet: 'Mochi', vet: 'Dr. Sofia Reyes', status: 'Confirmed' },
    { time: '2:00 PM', title: 'FVRCP Booster', pet: 'Luna', vet: 'Dr. Marco Santos', status: 'Reminder set' },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Appointments" subtitle="Plan and manage clinic visits" actionIcon="calendar-plus" onAction={onBook} />
      <View style={styles.monthRow}>
        <Text style={styles.monthTitle}>August 2026</Text>
        <View style={styles.monthControls}>
          <CircleButton icon="chevron-left" onPress={() => {}} />
          <CircleButton icon="chevron-right" onPress={() => {}} />
        </View>
      </View>
      <View style={styles.dateStrip}>
        {dates.map((item) => {
          const selected = item.date === selectedDate;
          return (
            <Pressable key={item.date} onPress={() => setSelectedDate(item.date)} style={[styles.dateCard, selected && styles.dateCardActive]}>
              <Text style={[styles.dateDay, selected && styles.dateTextActive]}>{item.day}</Text>
              <Text style={[styles.dateNumber, selected && styles.dateTextActive]}>{item.date}</Text>
              {item.date === '24' ? <View style={[styles.dateDot, selected && styles.dateDotActive]} /> : <View style={styles.dateDotPlaceholder} />}
            </Pressable>
          );
        })}
      </View>

      <View style={styles.scheduleHeader}>
        <View>
          <Text style={styles.sectionTitle}>Monday, August 24</Text>
          <Text style={styles.screenSubtitle}>2 appointments scheduled</Text>
        </View>
        <Pill label="Clinic open" tone="green" />
      </View>

      {visits.map((visit, index) => (
        <View key={visit.time} style={styles.visitRow}>
          <View style={styles.timeColumn}>
            <Text style={styles.visitTime}>{visit.time}</Text>
            <View style={styles.timelineLine} />
          </View>
          <View style={[styles.visitCard, index === 1 && styles.visitCardViolet]}>
            <View style={styles.cardTopRow}>
              <Pill label={visit.status} tone={index === 0 ? 'green' : 'violet'} />
              <Icon name="dots-horizontal" size={22} color={COLORS.muted} />
            </View>
            <Text style={styles.cardTitle}>{visit.title}</Text>
            <View style={styles.miniPetRow}>
              <Text style={styles.miniPetEmoji}>{index === 0 ? '🐶' : '🐱'}</Text>
              <Text style={styles.cardMeta}>{visit.pet} • {visit.vet}</Text>
            </View>
            <View style={styles.visitActions}>
              <Pressable style={styles.smallOutlineButton}><Text style={styles.smallOutlineText}>Reschedule</Text></Pressable>
              <Pressable style={styles.iconOnlyButton}><Icon name="message-text-outline" size={19} color={COLORS.teal} /></Pressable>
            </View>
          </View>
        </View>
      ))}

      <View style={styles.emptySlotCard}>
        <Icon name="calendar-clock" size={28} color={COLORS.teal} />
        <View style={styles.flexOne}>
          <Text style={styles.cardTitle}>Need another visit?</Text>
          <Text style={styles.cardMeta}>Book a convenient clinic schedule.</Text>
        </View>
        <Pressable onPress={onBook} style={styles.roundAddButton}>
          <Icon name="plus" size={22} color={COLORS.white} />
        </Pressable>
      </View>
    </ScrollView>
  );
}

function PetsScreen({ onNavigate, showToast }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="My Pets" subtitle="Profiles and care information" actionIcon="plus" onAction={() => showToast('New pet profile started')} />
      {PETS.map((pet, index) => (
        <View key={pet.id} style={styles.petProfileCard}>
          <View style={[styles.petProfileBanner, { backgroundColor: pet.color }]}>
            <View style={styles.petProfileTop}>
              <Text style={styles.largePetEmoji}>{pet.emoji}</Text>
              <View style={[styles.petStatusBadge, { backgroundColor: COLORS.white }]}>
                <View style={[styles.statusDot, { backgroundColor: index === 0 ? COLORS.green : COLORS.orange }]} />
                <Text style={styles.petStatusText}>{index === 0 ? 'Healthy' : 'Action needed'}</Text>
              </View>
            </View>
          </View>
          <View style={styles.petProfileBody}>
            <View style={styles.petNameRow}>
              <View>
                <Text style={styles.petName}>{pet.name}</Text>
                <Text style={styles.petBreed}>{pet.breed}</Text>
              </View>
              <CircleButton icon="pencil-outline" onPress={() => showToast(`${pet.name}'s profile is ready to edit`)} />
            </View>
            <Text style={styles.petDetails}>{pet.details}</Text>
            <View style={styles.petHealthRow}>
              <Icon name={index === 0 ? 'shield-check-outline' : 'alert-circle-outline'} size={20} color={index === 0 ? COLORS.green : COLORS.orange} />
              <Text style={[styles.petHealthText, { color: index === 0 ? COLORS.green : COLORS.orange }]}>{pet.status}</Text>
            </View>
            <View style={styles.petCardActions}>
              <PrimaryButton label="View records" compact secondary onPress={() => onNavigate('records')} icon="file-document-outline" />
              <PrimaryButton label="Book visit" compact onPress={() => onNavigate('appointments')} icon="calendar-plus" />
            </View>
          </View>
        </View>
      ))}
      <Pressable onPress={() => showToast('New pet profile started')} style={({ pressed }) => [styles.addPetCard, pressed && styles.pressed]}>
        <View style={styles.addPetIcon}><Icon name="plus" size={24} color={COLORS.teal} /></View>
        <View style={styles.flexOne}>
          <Text style={styles.cardTitle}>Add another pet</Text>
          <Text style={styles.cardMeta}>Create a health profile in minutes.</Text>
        </View>
        <Icon name="chevron-right" size={22} color={COLORS.teal} />
      </Pressable>
    </ScrollView>
  );
}

function RecordsScreen({ showToast }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Mochi', 'Luna'];
  const records = [
    { date: 'AUG 02', title: 'Annual Wellness Exam', pet: 'Mochi', detail: 'Physical exam • Dr. Sofia Reyes', icon: 'stethoscope', tone: COLORS.teal, soft: COLORS.tealSoft },
    { date: 'JUL 18', title: 'Complete Blood Count', pet: 'Luna', detail: 'Laboratory • Results normal', icon: 'test-tube', tone: COLORS.violet, soft: COLORS.violetSoft },
    { date: 'JUN 12', title: 'Anti-rabies Vaccine', pet: 'Mochi', detail: 'Vaccination • Valid until Jun 2027', icon: 'needle', tone: COLORS.orange, soft: COLORS.orangeSoft },
    { date: 'MAY 04', title: 'Skin Allergy Treatment', pet: 'Luna', detail: 'Prescription • Cetirizine 5 mg', icon: 'pill', tone: COLORS.blue, soft: COLORS.blueSoft },
  ];
  const visibleRecords = filter === 'All' ? records : records.filter((record) => record.pet === filter);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Medical Records" subtitle="Complete health history" actionIcon="file-upload-outline" onAction={() => showToast('Document upload opened')} />
      <View style={styles.searchBox}>
        <Icon name="magnify" size={21} color={COLORS.muted} />
        <TextInput placeholder="Search records, medicine, or doctor" placeholderTextColor="#93A1A3" style={styles.searchInput} />
        <Icon name="filter-variant" size={21} color={COLORS.teal} />
      </View>
      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterChipActive]}>
            {item !== 'All' ? <Text style={styles.filterEmoji}>{item === 'Mochi' ? '🐶' : '🐱'}</Text> : null}
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.recordSummary}>
        <View>
          <Text style={styles.recordSummaryValue}>{visibleRecords.length}</Text>
          <Text style={styles.recordSummaryLabel}>records shown</Text>
        </View>
        <View style={styles.recordSummaryDivider} />
        <View style={styles.flexOne}>
          <Text style={styles.recordSummaryTitle}>Health documents are secure</Text>
          <Text style={styles.recordSummaryLabel}>Updated August 2, 2026</Text>
        </View>
        <Icon name="shield-lock-outline" size={25} color={COLORS.teal} />
      </View>
      <SectionHeader title="Health timeline" />
      {visibleRecords.map((record, index) => (
        <View key={`${record.date}-${record.pet}`} style={styles.recordRow}>
          <View style={styles.recordDateColumn}>
            <Text style={styles.recordDate}>{record.date.split(' ')[0]}</Text>
            <Text style={styles.recordDay}>{record.date.split(' ')[1]}</Text>
            {index < visibleRecords.length - 1 ? <View style={styles.recordLine} /> : null}
          </View>
          <Pressable onPress={() => showToast(`${record.title} opened`)} style={({ pressed }) => [styles.recordCard, pressed && styles.pressed]}>
            <View style={[styles.recordIcon, { backgroundColor: record.soft }]}>
              <Icon name={record.icon} size={22} color={record.tone} />
            </View>
            <View style={styles.flexOne}>
              <View style={styles.recordTitleRow}>
                <Text style={styles.recordTitle}>{record.title}</Text>
                <Text style={styles.recordPet}>{record.pet}</Text>
              </View>
              <Text style={styles.recordDetail}>{record.detail}</Text>
            </View>
            <Icon name="chevron-right" size={21} color="#9AA8AA" />
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}

function VaccinesScreen({ onBack, onBook }) {
  const vaccines = [
    { pet: 'Luna', emoji: '🐱', vaccine: 'FVRCP Booster', due: 'Due Sep 2, 2026', status: 'Due soon', tone: 'orange' },
    { pet: 'Mochi', emoji: '🐶', vaccine: 'Bordetella', due: 'Due Nov 18, 2026', status: 'Scheduled', tone: 'violet' },
    { pet: 'Mochi', emoji: '🐶', vaccine: 'Anti-rabies', due: 'Valid until Jun 12, 2027', status: 'Current', tone: 'green' },
    { pet: 'Luna', emoji: '🐱', vaccine: 'Anti-rabies', due: 'Valid until Feb 8, 2027', status: 'Current', tone: 'green' },
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Vaccination Center" subtitle="Schedules and reminders" onBack={onBack} />
      <View style={styles.coverageCard}>
        <View style={styles.coverageRing}>
          <Text style={styles.coverageValue}>83%</Text>
          <Text style={styles.coverageLabel}>CURRENT</Text>
        </View>
        <View style={styles.flexOne}>
          <Text style={styles.coverageTitle}>Great job keeping them protected!</Text>
          <Text style={styles.coverageText}>5 of 6 recommended vaccines are current.</Text>
          <View style={styles.progressTrack}><View style={styles.progressFill} /></View>
        </View>
      </View>
      <View style={styles.reminderSettingsCard}>
        <View style={[styles.quickIcon, { backgroundColor: COLORS.orangeSoft }]}><Icon name="bell-ring-outline" size={24} color={COLORS.orange} /></View>
        <View style={styles.flexOne}>
          <Text style={styles.cardTitle}>Smart reminders are on</Text>
          <Text style={styles.cardMeta}>Alerts at 30, 7, and 1 day before due dates.</Text>
        </View>
        <Icon name="toggle-switch" size={35} color={COLORS.teal} />
      </View>
      <SectionHeader title="Vaccine schedule" />
      {vaccines.map((item) => (
        <View key={`${item.pet}-${item.vaccine}`} style={styles.vaccineRow}>
          <View style={styles.vaccinePetAvatar}><Text style={styles.miniPetEmoji}>{item.emoji}</Text></View>
          <View style={styles.flexOne}>
            <Text style={styles.recordTitle}>{item.vaccine}</Text>
            <Text style={styles.cardMeta}>{item.pet} • {item.due}</Text>
          </View>
          <Pill label={item.status} tone={item.tone} />
        </View>
      ))}
      <PrimaryButton label="Book vaccination" onPress={onBook} icon="calendar-plus" />
    </ScrollView>
  );
}

function PaymentsScreen({ onBack, showToast }) {
  const [paid, setPaid] = useState(false);
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Payments" subtitle="Invoices and payment history" onBack={onBack} actionIcon="wallet-outline" onAction={() => showToast('Payment methods opened')} />
      <View style={styles.balanceCard}>
        <View style={styles.cardTopRow}>
          <Text style={styles.balanceLabel}>OUTSTANDING BALANCE</Text>
          <View style={styles.secureBadge}><Icon name="lock-outline" size={15} color={COLORS.white} /><Text style={styles.secureText}>SECURE</Text></View>
        </View>
        <Text style={styles.balanceValue}>{paid ? '₱0.00' : '₱1,850.00'}</Text>
        <Text style={styles.balanceMeta}>{paid ? 'You are all caught up.' : 'Invoice #PM-082426 • Due August 24'}</Text>
        {!paid ? <PrimaryButton label="Pay securely" onPress={() => { setPaid(true); showToast('Prototype payment completed'); }} icon="credit-card-check-outline" /> : <View style={styles.paidConfirmation}><Icon name="check-circle" size={22} color={COLORS.green} /><Text style={styles.paidConfirmationText}>Payment recorded successfully</Text></View>}
      </View>
      <SectionHeader title="Recent transactions" action="View all" onAction={() => showToast('All transactions opened')} />
      {[
        { title: 'Annual Wellness Exam', date: 'Aug 2, 2026 • Mochi', amount: '₱1,200.00', status: 'Paid' },
        { title: 'Laboratory Tests', date: 'Jul 18, 2026 • Luna', amount: '₱2,450.00', status: 'Paid' },
        { title: 'Anti-rabies Vaccine', date: 'Jun 12, 2026 • Mochi', amount: '₱650.00', status: 'Paid' },
      ].map((transaction) => (
        <Pressable key={transaction.title} onPress={() => showToast('Receipt ready to download')} style={({ pressed }) => [styles.transactionRow, pressed && styles.pressed]}>
          <View style={styles.transactionIcon}><Icon name="receipt-text-outline" size={22} color={COLORS.blue} /></View>
          <View style={styles.flexOne}>
            <Text style={styles.recordTitle}>{transaction.title}</Text>
            <Text style={styles.cardMeta}>{transaction.date}</Text>
          </View>
          <View style={styles.transactionAmount}>
            <Text style={styles.amountText}>{transaction.amount}</Text>
            <Text style={styles.paidText}>{transaction.status}</Text>
          </View>
        </Pressable>
      ))}
      <View style={styles.paymentMethodCard}>
        <View style={styles.cardTopRow}>
          <View style={styles.paymentMethodCopy}>
            <Icon name="credit-card-outline" size={23} color={COLORS.teal} />
            <View><Text style={styles.cardTitle}>GCash •••• 4821</Text><Text style={styles.cardMeta}>Default payment method</Text></View>
          </View>
          <Text style={styles.editLink}>Edit</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function ReportsScreen({ onBack, showToast }) {
  const bars = [42, 68, 54, 80, 61, 92];
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Health Reports" subtitle="Care insights and summaries" onBack={onBack} actionIcon="download-outline" onAction={() => showToast('PDF report prepared')} />
      <View style={styles.reportHero}>
        <Text style={styles.balanceLabel}>CARE SUMMARY • 2026</Text>
        <Text style={styles.reportHeroTitle}>Your pets are doing well</Text>
        <Text style={styles.reportHeroText}>Preventive care is up 24% compared with last year.</Text>
        <View style={styles.reportStats}>
          <View><Text style={styles.reportStatValue}>8</Text><Text style={styles.reportStatLabel}>Clinic visits</Text></View>
          <View style={styles.reportDivider} />
          <View><Text style={styles.reportStatValue}>5</Text><Text style={styles.reportStatLabel}>Vaccines</Text></View>
          <View style={styles.reportDivider} />
          <View><Text style={styles.reportStatValue}>₱9.2k</Text><Text style={styles.reportStatLabel}>Care cost</Text></View>
        </View>
      </View>
      <View style={styles.chartCard}>
        <View style={styles.cardTopRow}>
          <View><Text style={styles.cardTitle}>Visits by month</Text><Text style={styles.cardMeta}>January – June 2026</Text></View>
          <Pill label="+24%" tone="green" />
        </View>
        <View style={styles.barChart}>
          {bars.map((height, index) => (
            <View key={index} style={styles.barColumn}>
              <View style={styles.barTrack}><View style={[styles.barFill, { height: `${height}%` }]} /></View>
              <Text style={styles.barLabel}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}</Text>
            </View>
          ))}
        </View>
      </View>
      <SectionHeader title="Downloadable reports" />
      {[
        { title: 'Complete Medical Summary', meta: 'Both pets • Updated Aug 2', icon: 'file-document-heart-outline', tone: COLORS.teal, soft: COLORS.tealSoft },
        { title: 'Vaccination Certificate', meta: 'Mochi • Valid through Jun 2027', icon: 'certificate-outline', tone: COLORS.orange, soft: COLORS.orangeSoft },
        { title: 'Expense Statement', meta: 'January – August 2026', icon: 'chart-box-outline', tone: COLORS.violet, soft: COLORS.violetSoft },
      ].map((report) => (
        <Pressable key={report.title} onPress={() => showToast(`${report.title} prepared`)} style={({ pressed }) => [styles.reportRow, pressed && styles.pressed]}>
          <View style={[styles.reportIcon, { backgroundColor: report.soft }]}><Icon name={report.icon} size={23} color={report.tone} /></View>
          <View style={styles.flexOne}><Text style={styles.recordTitle}>{report.title}</Text><Text style={styles.cardMeta}>{report.meta}</Text></View>
          <Icon name="download-outline" size={22} color={COLORS.teal} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

function MoreScreen({ onNavigate, showToast }) {
  const features = [
    { key: 'vaccines', title: 'Vaccination Center', subtitle: 'Reminders and schedules', icon: 'needle', tone: COLORS.orange, soft: COLORS.orangeSoft },
    { key: 'payments', title: 'Payments', subtitle: 'Invoices and receipts', icon: 'credit-card-outline', tone: COLORS.blue, soft: COLORS.blueSoft },
    { key: 'reports', title: 'Health Reports', subtitle: 'Insights and downloads', icon: 'chart-box-outline', tone: COLORS.violet, soft: COLORS.violetSoft },
    { key: 'settings', title: 'Settings', subtitle: 'Account and preferences', icon: 'cog-outline', tone: COLORS.teal, soft: COLORS.tealSoft },
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="More" subtitle="Services, account, and support" />
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}><Text style={styles.profileInitials}>ML</Text></View>
        <View style={styles.flexOne}><Text style={styles.profileName}>Mary Jean Layasan</Text><Text style={styles.cardMeta}>mary.layasan@example.com</Text></View>
        <CircleButton icon="pencil-outline" onPress={() => showToast('Profile editor opened')} />
      </View>
      <SectionHeader title="PetMate services" />
      {features.map((feature) => (
        <Pressable key={feature.key} onPress={() => onNavigate(feature.key)} style={({ pressed }) => [styles.featureRow, pressed && styles.pressed]}>
          <View style={[styles.featureIcon, { backgroundColor: feature.soft }]}><Icon name={feature.icon} size={24} color={feature.tone} /></View>
          <View style={styles.flexOne}><Text style={styles.cardTitle}>{feature.title}</Text><Text style={styles.cardMeta}>{feature.subtitle}</Text></View>
          <Icon name="chevron-right" size={23} color="#93A1A3" />
        </Pressable>
      ))}
      <SectionHeader title="Clinic support" />
      <View style={styles.supportGrid}>
        <Pressable onPress={() => showToast('Calling PetMate Clinic')} style={styles.supportCard}><Icon name="phone-outline" size={24} color={COLORS.teal} /><Text style={styles.supportTitle}>Call clinic</Text><Text style={styles.supportText}>(02) 8123 4567</Text></Pressable>
        <Pressable onPress={() => showToast('Support chat opened')} style={styles.supportCard}><Icon name="message-processing-outline" size={24} color={COLORS.violet} /><Text style={styles.supportTitle}>Chat with us</Text><Text style={styles.supportText}>Replies in minutes</Text></Pressable>
      </View>
      <View style={styles.clinicCard}>
        <View style={styles.clinicMapPlaceholder}><Icon name="map-marker-radius-outline" size={34} color={COLORS.teal} /></View>
        <View style={styles.clinicCopy}><Text style={styles.cardTitle}>PetMate Veterinary Clinic</Text><Text style={styles.cardMeta}>123 Mabini Street, Quezon City</Text><Text style={styles.clinicHours}>Open today • 8:00 AM – 7:00 PM</Text></View>
      </View>
    </ScrollView>
  );
}

function SettingsScreen({ onBack, showToast }) {
  const settings = [
    { title: 'Notifications', subtitle: 'Appointments, vaccines, and payments', icon: 'bell-outline' },
    { title: 'Privacy & security', subtitle: 'Password and record access', icon: 'shield-lock-outline' },
    { title: 'Language', subtitle: 'English', icon: 'translate' },
    { title: 'Help center', subtitle: 'Guides and frequently asked questions', icon: 'help-circle-outline' },
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <ScreenHeader title="Settings" subtitle="Manage your PetMate account" onBack={onBack} />
      {settings.map((setting) => (
        <Pressable key={setting.title} onPress={() => showToast(`${setting.title} opened`)} style={({ pressed }) => [styles.featureRow, pressed && styles.pressed]}>
          <View style={[styles.featureIcon, { backgroundColor: COLORS.tealSoft }]}><Icon name={setting.icon} size={23} color={COLORS.teal} /></View>
          <View style={styles.flexOne}><Text style={styles.cardTitle}>{setting.title}</Text><Text style={styles.cardMeta}>{setting.subtitle}</Text></View>
          <Icon name="chevron-right" size={23} color="#93A1A3" />
        </Pressable>
      ))}
      <Pressable onPress={() => showToast('Prototype sign-out selected')} style={styles.logoutButton}>
        <Icon name="logout-variant" size={21} color={COLORS.red} />
        <Text style={styles.logoutText}>Sign out</Text>
      </Pressable>
      <Text style={styles.versionText}>PetMate Mobile • Prototype v1.0.0</Text>
    </ScrollView>
  );
}

function BookingModal({ visible, onClose, onConfirm }) {
  const [pet, setPet] = useState('Mochi');
  const [service, setService] = useState('Wellness Exam');
  const [time, setTime] = useState('10:30 AM');
  const ChipChoice = ({ label, selected, onPress, emoji }) => (
    <Pressable onPress={onPress} style={[styles.choiceChip, selected && styles.choiceChipActive]}>
      {emoji ? <Text style={styles.filterEmoji}>{emoji}</Text> : null}
      <Text style={[styles.choiceText, selected && styles.choiceTextActive]}>{label}</Text>
    </Pressable>
  );
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
        <Pressable style={styles.modalDismissArea} onPress={onClose} />
        <View style={styles.modalSheet}>
          <View style={styles.modalHandle} />
          <View style={styles.modalHeader}>
            <View><Text style={styles.modalTitle}>Book an appointment</Text><Text style={styles.modalSubtitle}>Choose the best care schedule.</Text></View>
            <CircleButton icon="close" onPress={onClose} />
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalContent}>
            <Text style={styles.fieldLabel}>SELECT PET</Text>
            <View style={styles.choiceRow}>
              <ChipChoice label="Mochi" emoji="🐶" selected={pet === 'Mochi'} onPress={() => setPet('Mochi')} />
              <ChipChoice label="Luna" emoji="🐱" selected={pet === 'Luna'} onPress={() => setPet('Luna')} />
            </View>
            <Text style={styles.fieldLabel}>SERVICE</Text>
            <View style={styles.choiceWrap}>
              {['Wellness Exam', 'Vaccination', 'Dental Care'].map((item) => <ChipChoice key={item} label={item} selected={service === item} onPress={() => setService(item)} />)}
            </View>
            <Text style={styles.fieldLabel}>DATE</Text>
            <View style={styles.bookingDateCard}>
              <View style={styles.bookingDateIcon}><Icon name="calendar-month-outline" size={24} color={COLORS.teal} /></View>
              <View style={styles.flexOne}><Text style={styles.cardTitle}>Monday, August 24</Text><Text style={styles.cardMeta}>Next available date</Text></View>
              <Icon name="chevron-down" size={22} color={COLORS.muted} />
            </View>
            <Text style={styles.fieldLabel}>AVAILABLE TIME</Text>
            <View style={styles.choiceWrap}>
              {['9:00 AM', '10:30 AM', '1:30 PM', '3:00 PM'].map((item) => <ChipChoice key={item} label={item} selected={time === item} onPress={() => setTime(item)} />)}
            </View>
            <View style={styles.bookingSummary}>
              <Icon name="information-outline" size={22} color={COLORS.teal} />
              <Text style={styles.bookingSummaryText}>{pet} • {service} • Aug 24 at {time}</Text>
            </View>
            <PrimaryButton label="Confirm appointment" onPress={() => onConfirm({ pet, service, time })} icon="check" />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function NotificationsModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <Pressable style={styles.notificationOverlay} onPress={onClose}>
        <Pressable style={styles.notificationPanel} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <View><Text style={styles.modalTitle}>Notifications</Text><Text style={styles.modalSubtitle}>2 new updates</Text></View>
            <CircleButton icon="close" onPress={onClose} />
          </View>
          <View style={styles.notificationItem}>
            <View style={[styles.quickIcon, { backgroundColor: COLORS.orangeSoft }]}><Icon name="needle" size={23} color={COLORS.orange} /></View>
            <View style={styles.flexOne}><Text style={styles.recordTitle}>Vaccine due soon</Text><Text style={styles.cardMeta}>Luna’s FVRCP booster is due in 12 days.</Text><Text style={styles.notificationTime}>12 min ago</Text></View>
          </View>
          <View style={styles.notificationItem}>
            <View style={[styles.quickIcon, { backgroundColor: COLORS.tealSoft }]}><Icon name="calendar-check" size={23} color={COLORS.teal} /></View>
            <View style={styles.flexOne}><Text style={styles.recordTitle}>Appointment confirmed</Text><Text style={styles.cardMeta}>Mochi’s wellness exam is set for Aug 24.</Text><Text style={styles.notificationTime}>Yesterday</Text></View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [bookingVisible, setBookingVisible] = useState(false);
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2500);
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'appointments': return <AppointmentsScreen onBook={() => setBookingVisible(true)} />;
      case 'pets': return <PetsScreen onNavigate={setActiveScreen} showToast={showToast} />;
      case 'records': return <RecordsScreen showToast={showToast} />;
      case 'vaccines': return <VaccinesScreen onBack={() => setActiveScreen('more')} onBook={() => setBookingVisible(true)} />;
      case 'payments': return <PaymentsScreen onBack={() => setActiveScreen('more')} showToast={showToast} />;
      case 'reports': return <ReportsScreen onBack={() => setActiveScreen('more')} showToast={showToast} />;
      case 'settings': return <SettingsScreen onBack={() => setActiveScreen('more')} showToast={showToast} />;
      case 'more': return <MoreScreen onNavigate={setActiveScreen} showToast={showToast} />;
      default: return <HomeScreen onNavigate={setActiveScreen} onBook={() => setBookingVisible(true)} onNotifications={() => setNotificationsVisible(true)} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor={COLORS.canvas} />
      <View style={styles.appShell}>
        <View style={styles.screenArea}>{renderScreen()}</View>
        <BottomNav active={activeScreen} onChange={setActiveScreen} />
        {toast ? (
          <View style={styles.toast}>
            <Icon name="check-circle" size={20} color={COLORS.white} />
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        ) : null}
      </View>
      <BookingModal
        visible={bookingVisible}
        onClose={() => setBookingVisible(false)}
        onConfirm={({ pet, service }) => {
          setBookingVisible(false);
          showToast(`${service} booked for ${pet}`);
        }}
      />
      <NotificationsModal visible={notificationsVisible} onClose={() => setNotificationsVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.canvas, paddingTop: Platform.OS === 'android' ? 16 : 0 },
  appShell: { flex: 1, backgroundColor: COLORS.canvas },
  screenArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  flexOne: { flex: 1 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.99 }] },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandIcon: { width: 42, height: 42, borderRadius: 15, backgroundColor: COLORS.teal, alignItems: 'center', justifyContent: 'center' },
  brandIconCompact: { width: 34, height: 34, borderRadius: 12 },
  brandName: { color: COLORS.ink, fontSize: 20, fontWeight: '900', letterSpacing: -0.4 },
  brandNameCompact: { fontSize: 17 },
  brandTagline: { color: COLORS.muted, fontSize: 11, fontWeight: '600', marginTop: -1 },
  circleButton: { width: 44, height: 44, borderRadius: 15, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, alignItems: 'center', justifyContent: 'center' },
  notificationDot: { position: 'absolute', top: 9, right: 9, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.orange, borderWidth: 1.5, borderColor: COLORS.white },
  homeTopBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  greetingBlock: { marginBottom: 20 },
  eyebrow: { fontSize: 11, color: COLORS.teal, fontWeight: '800', letterSpacing: 1.2, marginBottom: 7 },
  heroTitle: { color: COLORS.ink, fontSize: 27, fontWeight: '900', letterSpacing: -0.7 },
  heroSubtitle: { color: COLORS.muted, fontSize: 14, marginTop: 5, lineHeight: 20 },
  upcomingCard: { backgroundColor: COLORS.white, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: COLORS.line, overflow: 'hidden', marginBottom: 26, shadowColor: '#143E3A', shadowOpacity: 0.07, shadowRadius: 14, shadowOffset: { width: 0, height: 7 }, elevation: 2 },
  upcomingGlow: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: COLORS.tealSoft, right: -42, top: -52 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6, alignSelf: 'flex-start' },
  pillTeal: { backgroundColor: COLORS.tealSoft },
  pillOrange: { backgroundColor: COLORS.orangeSoft },
  pillGreen: { backgroundColor: COLORS.greenSoft },
  pillRed: { backgroundColor: COLORS.redSoft },
  pillViolet: { backgroundColor: COLORS.violetSoft },
  pillText: { fontSize: 10, fontWeight: '800' },
  appointmentPetRow: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 18 },
  petAvatar: { width: 52, height: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  petEmoji: { fontSize: 29 },
  cardTitle: { color: COLORS.ink, fontSize: 15, fontWeight: '800', lineHeight: 21 },
  cardMeta: { color: COLORS.muted, fontSize: 12, marginTop: 3, lineHeight: 17 },
  appointmentDetails: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 18, paddingVertical: 13, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.line },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detailText: { color: COLORS.ink, fontSize: 12, fontWeight: '700' },
  cardLink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14 },
  cardLinkText: { color: COLORS.teal, fontSize: 13, fontWeight: '800' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13, marginTop: 2 },
  sectionTitle: { color: COLORS.ink, fontSize: 18, fontWeight: '900', letterSpacing: -0.3 },
  sectionAction: { color: COLORS.teal, fontSize: 12, fontWeight: '800' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 26 },
  quickAction: { width: '48.5%', minHeight: 76, padding: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  quickIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { flex: 1, color: COLORS.ink, fontSize: 12, lineHeight: 16, fontWeight: '800' },
  metricRow: { flexDirection: 'row', gap: 11, marginBottom: 14 },
  metricCard: { flex: 1, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 20, padding: 14 },
  metricIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  metricValue: { color: COLORS.ink, fontSize: 23, fontWeight: '900' },
  metricLabel: { color: COLORS.muted, fontSize: 11, marginTop: 3, lineHeight: 15 },
  reminderCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.orangeSoft, borderRadius: 20, padding: 15, marginBottom: 8 },
  reminderIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  reminderLabel: { color: COLORS.orange, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  reminderTitle: { color: COLORS.ink, fontSize: 14, fontWeight: '800', marginTop: 3 },
  reminderMeta: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  screenHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  screenHeaderCopy: { flex: 1 },
  screenTitle: { color: COLORS.ink, fontSize: 24, fontWeight: '900', letterSpacing: -0.6 },
  screenSubtitle: { color: COLORS.muted, fontSize: 12, marginTop: 3 },
  headerSpacer: { width: 1 },
  monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  monthTitle: { color: COLORS.ink, fontSize: 17, fontWeight: '800' },
  monthControls: { flexDirection: 'row', gap: 7 },
  dateStrip: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  dateCard: { width: '18%', minHeight: 78, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, alignItems: 'center', justifyContent: 'center', paddingVertical: 9 },
  dateCardActive: { backgroundColor: COLORS.teal, borderColor: COLORS.teal },
  dateDay: { color: COLORS.muted, fontSize: 9, fontWeight: '800' },
  dateNumber: { color: COLORS.ink, fontSize: 20, fontWeight: '900', marginTop: 5 },
  dateTextActive: { color: COLORS.white },
  dateDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: COLORS.orange, marginTop: 5 },
  dateDotActive: { backgroundColor: COLORS.white },
  dateDotPlaceholder: { height: 5, marginTop: 5 },
  scheduleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  visitRow: { flexDirection: 'row', gap: 10 },
  timeColumn: { width: 66, alignItems: 'center' },
  visitTime: { color: COLORS.ink, fontSize: 11, fontWeight: '800', marginTop: 4 },
  timelineLine: { flex: 1, width: 1, backgroundColor: COLORS.line, marginTop: 8 },
  visitCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: 20, borderLeftWidth: 4, borderLeftColor: COLORS.teal, padding: 15, marginBottom: 14, borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: COLORS.line },
  visitCardViolet: { borderLeftColor: COLORS.violet },
  miniPetRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 7 },
  miniPetEmoji: { fontSize: 19 },
  visitActions: { flexDirection: 'row', gap: 8, marginTop: 14 },
  smallOutlineButton: { height: 38, borderRadius: 12, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 13, alignItems: 'center', justifyContent: 'center' },
  smallOutlineText: { color: COLORS.teal, fontSize: 11, fontWeight: '800' },
  iconOnlyButton: { width: 38, height: 38, borderRadius: 12, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  emptySlotCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 20, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#BBD7D2', padding: 16, backgroundColor: COLORS.tealSoft, marginTop: 5 },
  roundAddButton: { width: 40, height: 40, borderRadius: 14, backgroundColor: COLORS.teal, alignItems: 'center', justifyContent: 'center' },
  petProfileCard: { backgroundColor: COLORS.white, borderRadius: 24, borderWidth: 1, borderColor: COLORS.line, overflow: 'hidden', marginBottom: 16 },
  petProfileBanner: { height: 120, padding: 16 },
  petProfileTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  largePetEmoji: { fontSize: 70 },
  petStatusBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 99 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  petStatusText: { color: COLORS.ink, fontSize: 10, fontWeight: '800' },
  petProfileBody: { padding: 17 },
  petNameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  petName: { color: COLORS.ink, fontSize: 22, fontWeight: '900' },
  petBreed: { color: COLORS.muted, fontSize: 12, marginTop: 2 },
  petDetails: { color: COLORS.ink, fontSize: 12, fontWeight: '600', marginTop: 12 },
  petHealthRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 13, paddingTop: 13, borderTopWidth: 1, borderColor: COLORS.line },
  petHealthText: { fontSize: 12, fontWeight: '800' },
  petCardActions: { flexDirection: 'row', gap: 9, marginTop: 15 },
  primaryButton: { minHeight: 50, borderRadius: 16, backgroundColor: COLORS.teal, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 },
  primaryButtonCompact: { minHeight: 44, flex: 1, marginTop: 0, paddingHorizontal: 10 },
  primaryButtonText: { color: COLORS.white, fontSize: 13, fontWeight: '900' },
  secondaryButton: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#BBD7D2' },
  secondaryButtonText: { color: COLORS.teal },
  addPetCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.white, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#BBD7D2', borderRadius: 20, padding: 16 },
  addPetIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  searchBox: { minHeight: 50, borderRadius: 16, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 9 },
  searchInput: { flex: 1, color: COLORS.ink, fontSize: 12, paddingVertical: 12 },
  filterRow: { flexDirection: 'row', gap: 9, marginVertical: 16 },
  filterChip: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 99, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white, paddingVertical: 9, paddingHorizontal: 14 },
  filterChipActive: { backgroundColor: COLORS.teal, borderColor: COLORS.teal },
  filterEmoji: { fontSize: 15 },
  filterText: { color: COLORS.muted, fontSize: 11, fontWeight: '800' },
  filterTextActive: { color: COLORS.white },
  recordSummary: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.tealSoft, padding: 15, borderRadius: 20, marginBottom: 22 },
  recordSummaryValue: { color: COLORS.teal, fontSize: 24, fontWeight: '900' },
  recordSummaryLabel: { color: COLORS.muted, fontSize: 10, marginTop: 1 },
  recordSummaryDivider: { width: 1, alignSelf: 'stretch', backgroundColor: '#CDE4DF' },
  recordSummaryTitle: { color: COLORS.ink, fontSize: 12, fontWeight: '800' },
  recordRow: { flexDirection: 'row', gap: 10 },
  recordDateColumn: { width: 44, alignItems: 'center' },
  recordDate: { color: COLORS.teal, fontSize: 9, fontWeight: '900' },
  recordDay: { color: COLORS.ink, fontSize: 17, fontWeight: '900', marginTop: 2 },
  recordLine: { flex: 1, width: 1, backgroundColor: COLORS.line, marginTop: 7 },
  recordCard: { flex: 1, minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 13, marginBottom: 12 },
  recordIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  recordTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5 },
  recordTitle: { flex: 1, color: COLORS.ink, fontSize: 13, fontWeight: '800', lineHeight: 18 },
  recordPet: { color: COLORS.teal, fontSize: 9, fontWeight: '900' },
  recordDetail: { color: COLORS.muted, fontSize: 10, marginTop: 4, lineHeight: 15 },
  coverageCard: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: COLORS.teal, borderRadius: 24, padding: 18, marginBottom: 14 },
  coverageRing: { width: 82, height: 82, borderRadius: 41, borderWidth: 8, borderColor: '#61B7A9', alignItems: 'center', justifyContent: 'center' },
  coverageValue: { color: COLORS.white, fontSize: 20, fontWeight: '900' },
  coverageLabel: { color: '#BFE5DE', fontSize: 7, fontWeight: '900', letterSpacing: 0.8 },
  coverageTitle: { color: COLORS.white, fontSize: 15, fontWeight: '900', lineHeight: 20 },
  coverageText: { color: '#C9E8E2', fontSize: 11, marginTop: 5, lineHeight: 16 },
  progressTrack: { height: 5, borderRadius: 3, backgroundColor: '#3B9188', marginTop: 12, overflow: 'hidden' },
  progressFill: { width: '83%', height: '100%', backgroundColor: COLORS.white, borderRadius: 3 },
  reminderSettingsCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 20, padding: 14, marginBottom: 23 },
  vaccineRow: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 13, marginBottom: 10 },
  vaccinePetAvatar: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.canvas, alignItems: 'center', justifyContent: 'center' },
  balanceCard: { backgroundColor: COLORS.tealDark, borderRadius: 24, padding: 19, marginBottom: 24 },
  balanceLabel: { color: '#BFE5DE', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  secureBadge: { flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: '#3B827C', borderRadius: 99, paddingHorizontal: 8, paddingVertical: 5 },
  secureText: { color: COLORS.white, fontSize: 8, fontWeight: '900' },
  balanceValue: { color: COLORS.white, fontSize: 36, fontWeight: '900', letterSpacing: -1, marginTop: 18 },
  balanceMeta: { color: '#C9E8E2', fontSize: 11, marginTop: 3 },
  paidConfirmation: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: COLORS.white, borderRadius: 15, padding: 14, marginTop: 16 },
  paidConfirmationText: { color: COLORS.green, fontSize: 12, fontWeight: '800' },
  transactionRow: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, padding: 13, borderRadius: 18, marginBottom: 10 },
  transactionIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center' },
  transactionAmount: { alignItems: 'flex-end' },
  amountText: { color: COLORS.ink, fontSize: 12, fontWeight: '900' },
  paidText: { color: COLORS.green, fontSize: 9, fontWeight: '800', marginTop: 4 },
  paymentMethodCard: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, padding: 15, borderRadius: 18, marginTop: 10 },
  paymentMethodCopy: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  editLink: { color: COLORS.teal, fontSize: 12, fontWeight: '800' },
  reportHero: { backgroundColor: COLORS.violet, borderRadius: 24, padding: 19, marginBottom: 14 },
  reportHeroTitle: { color: COLORS.white, fontSize: 23, fontWeight: '900', marginTop: 15, letterSpacing: -0.5 },
  reportHeroText: { color: '#DDD8FA', fontSize: 12, marginTop: 5 },
  reportStats: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22 },
  reportStatValue: { color: COLORS.white, fontSize: 20, fontWeight: '900' },
  reportStatLabel: { color: '#DDD8FA', fontSize: 9, marginTop: 2 },
  reportDivider: { width: 1, height: 34, backgroundColor: '#968BD5' },
  chartCard: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 22, padding: 17, marginBottom: 23 },
  barChart: { height: 155, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 20 },
  barColumn: { width: '13%', height: '100%', alignItems: 'center', justifyContent: 'flex-end' },
  barTrack: { flex: 1, width: 18, borderRadius: 7, backgroundColor: COLORS.violetSoft, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 7, backgroundColor: COLORS.violet },
  barLabel: { color: COLORS.muted, fontSize: 9, marginTop: 7 },
  reportRow: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 13, marginBottom: 10 },
  reportIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 22, padding: 15, marginBottom: 23 },
  profileAvatar: { width: 55, height: 55, borderRadius: 19, backgroundColor: COLORS.teal, alignItems: 'center', justifyContent: 'center' },
  profileInitials: { color: COLORS.white, fontSize: 18, fontWeight: '900' },
  profileName: { color: COLORS.ink, fontSize: 15, fontWeight: '900' },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 13, marginBottom: 10 },
  featureIcon: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  supportGrid: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  supportCard: { flex: 1, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 19, padding: 15 },
  supportTitle: { color: COLORS.ink, fontSize: 13, fontWeight: '800', marginTop: 12 },
  supportText: { color: COLORS.muted, fontSize: 10, marginTop: 3 },
  clinicCard: { flexDirection: 'row', backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 20, overflow: 'hidden', marginTop: 3 },
  clinicMapPlaceholder: { width: 90, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  clinicCopy: { flex: 1, padding: 14 },
  clinicHours: { color: COLORS.green, fontSize: 10, fontWeight: '800', marginTop: 8 },
  logoutButton: { minHeight: 50, borderRadius: 16, backgroundColor: COLORS.redSoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 },
  logoutText: { color: COLORS.red, fontSize: 13, fontWeight: '900' },
  versionText: { color: COLORS.muted, fontSize: 10, textAlign: 'center', marginTop: 20 },
  bottomNav: { flexDirection: 'row', backgroundColor: COLORS.white, borderTopWidth: 1, borderColor: COLORS.line, paddingTop: 7, paddingBottom: Platform.OS === 'ios' ? 4 : 7, paddingHorizontal: 6 },
  navItem: { flex: 1, minHeight: 58, alignItems: 'center', justifyContent: 'center' },
  navIconWrap: { width: 40, height: 30, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  navIconWrapActive: { backgroundColor: COLORS.tealSoft },
  navLabel: { color: '#809093', fontSize: 9, fontWeight: '700', marginTop: 2 },
  navLabelActive: { color: COLORS.teal, fontWeight: '900' },
  toast: { position: 'absolute', left: 20, right: 20, bottom: 72, minHeight: 50, borderRadius: 16, backgroundColor: COLORS.ink, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 15, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  toastText: { color: COLORS.white, fontSize: 12, fontWeight: '800', flex: 1 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(14, 35, 39, 0.48)', justifyContent: 'flex-end' },
  modalDismissArea: { flex: 1 },
  modalSheet: { maxHeight: '87%', backgroundColor: COLORS.canvas, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 9 },
  modalHandle: { width: 42, height: 5, borderRadius: 3, backgroundColor: '#C8D1D0', alignSelf: 'center', marginBottom: 10 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 14 },
  modalTitle: { color: COLORS.ink, fontSize: 20, fontWeight: '900', letterSpacing: -0.4 },
  modalSubtitle: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  modalContent: { paddingHorizontal: 20, paddingBottom: 30 },
  fieldLabel: { color: COLORS.muted, fontSize: 9, fontWeight: '900', letterSpacing: 1, marginTop: 13, marginBottom: 9 },
  choiceRow: { flexDirection: 'row', gap: 9 },
  choiceWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choiceChip: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 42, borderRadius: 14, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 14, justifyContent: 'center' },
  choiceChipActive: { backgroundColor: COLORS.tealSoft, borderColor: COLORS.teal },
  choiceText: { color: COLORS.muted, fontSize: 11, fontWeight: '800' },
  choiceTextActive: { color: COLORS.teal },
  bookingDateCard: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 17, padding: 12 },
  bookingDateIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  bookingSummary: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: COLORS.tealSoft, borderRadius: 15, padding: 13, marginTop: 18 },
  bookingSummaryText: { flex: 1, color: COLORS.tealDark, fontSize: 11, fontWeight: '700' },
  notificationOverlay: { flex: 1, backgroundColor: 'rgba(14, 35, 39, 0.45)', paddingHorizontal: 18, paddingTop: 90 },
  notificationPanel: { backgroundColor: COLORS.canvas, borderRadius: 26, paddingTop: 14, overflow: 'hidden' },
  notificationItem: { flexDirection: 'row', gap: 11, paddingHorizontal: 18, paddingVertical: 15, backgroundColor: COLORS.white, borderTopWidth: 1, borderColor: COLORS.line },
  notificationTime: { color: COLORS.teal, fontSize: 9, fontWeight: '800', marginTop: 6 },
});
