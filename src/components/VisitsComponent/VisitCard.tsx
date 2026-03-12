
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const VisitCard = ({ visit, beatName, onDelete, onPress }) => {

//   return (
//     <View style={styles.card}>

//       <TouchableOpacity onPress={() => onPress(visit)}>

//         <TouchableOpacity
//           style={styles.deleteIcon}
//           onPress={() => onDelete(visit)}
//         >
//           <Ionicons name="close-circle" size={22} color="grey" />
//         </TouchableOpacity>

//         <View style={styles.topRow}>

//           <View style={{ flex: 1 }}>

//             <Text style={styles.visitName}>
//               {visit.visitName}
//             </Text>

//             <Text style={styles.beatName}>
//               Beat : {beatName}
//             </Text>

//           </View>

//         </View>

//       </TouchableOpacity>

//     </View>
//   );
// };

// export default VisitCard;

// const styles = StyleSheet.create({

//   card: {
//     width: '45%',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 10,
//     marginBottom: 12,
//     elevation: 5,
//     borderWidth: 1,
//     borderColor: '#1a3c8f',
//     marginTop:10,
//     marginLeft: 10
//   },

//   topRow: {
//     flexDirection: 'row',
//     marginBottom: 6,
//   },

//   visitName: {
//     fontSize: 14,
//     fontWeight: '600',
//   },

//   beatName: {
//     color: '#1a3c8f',
//     fontWeight: '600',
//   },

//   deleteIcon: {
//     position: 'absolute',
//     top: -8,
//     right: -5,
//     zIndex: 10,
//   },

// });



















import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const VisitCard = ({ visit, beatName, onDelete, onPress }) => {

  // Helper function to format field labels
  const renderInfoRow = (icon, label, value) => {
    if (!value) return null;
    return (
      <View style={styles.infoRow}>
        <Ionicons name={icon} size={16} color="#1a3c8f" />
        <Text style={styles.infoLabel}>{label}:</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    );
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => onPress(visit)}
      activeOpacity={0.7}
    >
      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteIcon}
        onPress={() => onDelete(visit)}
      >
        <Ionicons name="close-circle" size={24} color="#ff4444" />
      </TouchableOpacity>

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.visitName}>{visit.visitName}</Text>
          <View style={styles.beatBadge}>
            <Ionicons name="map-outline" size={14} color="#fff" />
            <Text style={styles.beatBadgeText}>{beatName || 'No Beat'}</Text>
          </View>
        </View>
      </View>

      {/* Status Badge */}
      {visit.visitStatus && (
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{visit.visitStatus}</Text>
        </View>
      )}

      {/* Details Grid */}
      <View style={styles.detailsContainer}>
        {/* Owner Information */}
        {visit.ownerNumber && (
          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Owner Details</Text>
            {renderInfoRow('person-outline', 'Number', visit.ownerNumber)}
          </View>
        )}

        {/* Location Information */}
        {(visit.visitAddress || visit.visitLat || visit.visitLong) && (
          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Location</Text>
            {renderInfoRow('location-outline', 'Address', visit.visitAddress)}
            <View style={styles.coordinatesRow}>
              {visit.visitLat && (
                <View style={styles.coordinateItem}>
                  <Ionicons name="navigate-outline" size={14} color="#666" />
                  <Text style={styles.coordinateText}>Lat: {visit.visitLat}</Text>
                </View>
              )}
              {visit.visitLong && (
                <View style={styles.coordinateItem}>
                  <Ionicons name="navigate-outline" size={14} color="#666" />
                  <Text style={styles.coordinateText}>Long: {visit.visitLong}</Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Classification Information */}
        {(visit.visitClass || visit.visitChannel || visit.visitSubChannel) && (
          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Classification</Text>
            {renderInfoRow('pricetag-outline', 'Class', visit.visitClass)}
            {renderInfoRow('git-branch-outline', 'Channel', visit.visitChannel)}
            {renderInfoRow('code-working-outline', 'Sub-Channel', visit.visitSubChannel)}
          </View>
        )}
      </View>

      {/* Footer with visit ID */}
      {/* <View style={styles.footer}>
        <Text style={styles.visitId}>ID: {visit.id?.slice(-8)}</Text>
      </View> */}
    </TouchableOpacity>
  );
};

export default VisitCard;

const styles = StyleSheet.create({
  card: {
    width: '95%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#1a3c8f',
    position: 'relative',
    // borderColor:'#1a3c8f'
    marginBottom: 10
  },
  deleteIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  header: {
    marginBottom: 16,
    paddingRight: 30, // Space for delete icon
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  visitName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a3c8f',
    flex: 1,
  },
  beatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a3c8f',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  beatBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e8f4fd',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1a3c8f',
  },
  statusText: {
    color: '#1a3c8f',
    fontSize: 12,
    fontWeight: '600',
  },
  detailsContainer: {
    gap: 16,
  },
  detailSection: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1a3c8f',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
    flexWrap: 'wrap',
  },
  infoLabel: {
    fontSize: 13,
    color: '#6c757d',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    color: '#212529',
    fontWeight: '400',
    flex: 1,
  },
  coordinatesRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  coordinateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#e9ecef',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  coordinateText: {
    fontSize: 11,
    color: '#495057',
  },
  footer: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  visitId: {
    fontSize: 11,
    color: '#adb5bd',
    textAlign: 'right',
  },
});