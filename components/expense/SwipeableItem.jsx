// Replace the entire component with this updated version:
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import colors from '../../utils/consts/colors';

export default function SwipeableItem({
  children,
  onDelete,
  onEdit,
  rightActions = true,
  leftActions = false
}) {
  const translateX = useRef(new Animated.Value(0)).current;
  const lastOffset = useRef(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.setValue(event.translationX);
    })
    .onEnd((event) => {
      const { translationX, velocityX } = event;
      const currentOffset = lastOffset.current + translationX;

      const shouldOpen = velocityX > 0.5 || (velocityX > -0.5 && currentOffset > 100);
      const shouldClose = velocityX < -0.5 || (velocityX < 0.5 && currentOffset < -100);

      let finalOffset = 0;

      if (shouldOpen && rightActions) {
        finalOffset = 120;
      } else if (shouldClose && leftActions) {
        finalOffset = -120;
      }

      lastOffset.current = finalOffset;

      Animated.spring(translateX, {
        toValue: finalOffset,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    });

  return (
    <View style={styles.container}>
      <View style={styles.actionsContainer}>
        {rightActions && (
          <View style={styles.rightActions}>
            <View style={[styles.actionButton, styles.editButton]}>
              <Text style={styles.actionText}>Edit</Text>
            </View>
            <View style={[styles.actionButton, styles.deleteButton]}>
              <Text style={styles.actionText}>Delete</Text>
            </View>
          </View>
        )}
        {leftActions && (
          <View style={styles.leftActions}>
            <View style={[styles.actionButton, styles.archiveButton]}>
              <Text style={styles.actionText}>Archive</Text>
            </View>
          </View>
        )}
      </View>

      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.contentContainer,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 5,
    marginVertical: 4,
  },
  actionsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 60,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  editButton: {
    backgroundColor: colors.primary,
  },
  deleteButton: {
    backgroundColor: '#ff4444',
  },
  archiveButton: {
    backgroundColor: colors.mintDark,
  },
  actionText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  contentContainer: {
    backgroundColor: colors.white,
    zIndex: 1,
  },
});