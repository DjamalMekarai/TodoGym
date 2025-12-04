// TensorFlow.js Pose Detection Service for Form Correction
import * as poseDetection from '@tensorflow-models/pose-detection';
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';

class PoseDetectionService {
  constructor() {
    this.detector = null;
    this.isInitialized = false;
  }

  /**
   * Initialize the pose detection model
   */
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Set backend to WebGL for better performance
      await tf.setBackend('webgl');
      await tf.ready();

      // Create detector with MoveNet model (fast and accurate)
      const model = poseDetection.SupportedModels.MoveNet;
      const detectorConfig = {
        modelType: poseDetection.movenet.modelType.SINGLEPOSE_THUNDER,
        enableSmoothing: true,
        minPoseScore: 0.3
      };

      this.detector = await poseDetection.createDetector(model, detectorConfig);
      this.isInitialized = true;
      
      console.log('Pose detection model initialized successfully');
    } catch (error) {
      console.error('Failed to initialize pose detection:', error);
      throw error;
    }
  }

  /**
   * Detect poses from video frame
   */
  async detectPose(videoElement) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const poses = await this.detector.estimatePoses(videoElement);
      
      if (poses.length > 0) {
        return this.processPoseData(poses[0]);
      }
      
      return null;
    } catch (error) {
      console.error('Pose detection error:', error);
      return null;
    }
  }

  /**
   * Process raw pose data and calculate joint angles
   */
  processPoseData(pose) {
    const keypoints = pose.keypoints;
    const angles = this.calculateAngles(keypoints);
    
    return {
      keypoints: keypoints.map(kp => ({
        name: kp.name,
        x: kp.x,
        y: kp.y,
        confidence: kp.score
      })),
      angles,
      confidence: pose.score
    };
  }

  /**
   * Calculate angles between joints
   */
  calculateAngles(keypoints) {
    const angles = {};

    // Helper function to get keypoint by name
    const getPoint = (name) => keypoints.find(kp => kp.name === name);

    // Calculate elbow angles (left and right)
    const leftShoulder = getPoint('left_shoulder');
    const leftElbow = getPoint('left_elbow');
    const leftWrist = getPoint('left_wrist');
    
    if (leftShoulder && leftElbow && leftWrist) {
      angles.leftElbow = this.calculateAngle(leftShoulder, leftElbow, leftWrist);
    }

    const rightShoulder = getPoint('right_shoulder');
    const rightElbow = getPoint('right_elbow');
    const rightWrist = getPoint('right_wrist');
    
    if (rightShoulder && rightElbow && rightWrist) {
      angles.rightElbow = this.calculateAngle(rightShoulder, rightElbow, rightWrist);
    }

    // Calculate knee angles
    const leftHip = getPoint('left_hip');
    const leftKnee = getPoint('left_knee');
    const leftAnkle = getPoint('left_ankle');
    
    if (leftHip && leftKnee && leftAnkle) {
      angles.leftKnee = this.calculateAngle(leftHip, leftKnee, leftAnkle);
    }

    const rightHip = getPoint('right_hip');
    const rightKnee = getPoint('right_knee');
    const rightAnkle = getPoint('right_ankle');
    
    if (rightHip && rightKnee && rightAnkle) {
      angles.rightKnee = this.calculateAngle(rightHip, rightKnee, rightAnkle);
    }

    // Calculate hip angles
    if (leftShoulder && leftHip && leftKnee) {
      angles.leftHip = this.calculateAngle(leftShoulder, leftHip, leftKnee);
    }

    if (rightShoulder && rightHip && rightKnee) {
      angles.rightHip = this.calculateAngle(rightShoulder, rightHip, rightKnee);
    }

    // Calculate shoulder angles
    const leftEar = getPoint('left_ear');
    if (leftEar && leftShoulder && leftElbow) {
      angles.leftShoulder = this.calculateAngle(leftEar, leftShoulder, leftElbow);
    }

    const rightEar = getPoint('right_ear');
    if (rightEar && rightShoulder && rightElbow) {
      angles.rightShoulder = this.calculateAngle(rightEar, rightShoulder, rightElbow);
    }

    return angles;
  }

  /**
   * Calculate angle between three points
   */
  calculateAngle(point1, point2, point3) {
    const radians = Math.atan2(point3.y - point2.y, point3.x - point2.x) -
                    Math.atan2(point1.y - point2.y, point1.x - point2.x);
    
    let angle = Math.abs(radians * 180.0 / Math.PI);
    
    if (angle > 180.0) {
      angle = 360.0 - angle;
    }
    
    return Math.round(angle);
  }

  /**
   * Analyze exercise form based on pose data
   */
  analyzeForm(exerciseName, poseData, exercisePhase) {
    const issues = [];
    let overallScore = 100;

    // Exercise-specific form checks
    switch (exerciseName.toLowerCase()) {
      case 'squat':
        const squatIssues = this.checkSquatForm(poseData);
        issues.push(...squatIssues);
        break;
      
      case 'push-up':
      case 'pushup':
        const pushupIssues = this.checkPushupForm(poseData);
        issues.push(...pushupIssues);
        break;
      
      case 'deadlift':
        const deadliftIssues = this.checkDeadliftForm(poseData);
        issues.push(...deadliftIssues);
        break;
      
      case 'plank':
        const plankIssues = this.checkPlankForm(poseData);
        issues.push(...plankIssues);
        break;
      
      default:
        issues.push({
          type: 'unsupported_exercise',
          severity: 'info',
          description: 'Form checking not yet available for this exercise'
        });
    }

    // Calculate score deductions
    issues.forEach(issue => {
      switch (issue.severity) {
        case 'major':
          overallScore -= 20;
          break;
        case 'moderate':
          overallScore -= 10;
          break;
        case 'minor':
          overallScore -= 5;
          break;
      }
    });

    overallScore = Math.max(0, overallScore);

    return {
      overallScore,
      formScore: overallScore,
      issues,
      timestamp: Date.now()
    };
  }

  /**
   * Check squat form
   */
  checkSquatForm(poseData) {
    const issues = [];
    const { angles } = poseData;

    // Check knee angle (should be around 90° at bottom)
    if (angles.leftKnee && angles.leftKnee < 70) {
      issues.push({
        type: 'excessive_knee_flexion',
        severity: 'moderate',
        description: 'Knees are bending too far forward. This can put excessive stress on the knee joint.',
        suggestions: ['Push your hips back more', 'Keep knees behind toes', 'Focus on sitting back']
      });
    }

    // Check back angle (should remain relatively upright)
    if (angles.leftHip && angles.leftHip < 45) {
      issues.push({
        type: 'excessive_forward_lean',
        severity: 'major',
        description: 'Excessive forward lean detected. This can strain your lower back.',
        suggestions: ['Keep chest up', 'Engage your core', 'Look straight ahead']
      });
    }

    // Check depth (hip should go below knee level)
    if (angles.leftKnee && angles.leftKnee > 120) {
      issues.push({
        type: 'insufficient_depth',
        severity: 'minor',
        description: 'Not reaching full depth. Aim to get hips below knee level.',
        suggestions: ['Squat deeper', 'Improve hip mobility', 'Work on ankle flexibility']
      });
    }

    return issues;
  }

  /**
   * Check push-up form
   */
  checkPushupForm(poseData) {
    const issues = [];
    const { angles, keypoints } = poseData;

    // Check body alignment (should be straight line)
    const shoulder = keypoints.find(kp => kp.name === 'left_shoulder');
    const hip = keypoints.find(kp => kp.name === 'left_hip');
    const ankle = keypoints.find(kp => kp.name === 'left_ankle');

    if (shoulder && hip && ankle) {
      const hipDrop = Math.abs(hip.y - ((shoulder.y + ankle.y) / 2));
      
      if (hipDrop > 50) {
        issues.push({
          type: 'poor_body_alignment',
          severity: 'major',
          description: 'Hips are sagging or piking. Maintain a straight line from head to heels.',
          suggestions: ['Engage your core', 'Squeeze your glutes', 'Keep body rigid']
        });
      }
    }

    // Check elbow angle at bottom position
    if (angles.leftElbow && angles.leftElbow > 110) {
      issues.push({
        type: 'insufficient_depth',
        severity: 'moderate',
        description: 'Not lowering deep enough. Chest should nearly touch the ground.',
        suggestions: ['Lower down more', 'Aim for 90° elbow bend', 'Build strength gradually']
      });
    }

    return issues;
  }

  /**
   * Check deadlift form
   */
  checkDeadliftForm(poseData) {
    const issues = [];
    const { angles } = poseData;

    // Check back angle (should remain neutral)
    if (angles.leftHip && angles.leftHip < 30) {
      issues.push({
        type: 'rounded_back',
        severity: 'major',
        description: 'Back is rounding. This is dangerous and can cause injury.',
        suggestions: ['Keep chest up', 'Engage lats', 'Reduce weight', 'Focus on hip hinge']
      });
    }

    return issues;
  }

  /**
   * Check plank form
   */
  checkPlankForm(poseData) {
    const issues = [];
    const { keypoints } = poseData;

    const shoulder = keypoints.find(kp => kp.name === 'left_shoulder');
    const hip = keypoints.find(kp => kp.name === 'left_hip');
    const ankle = keypoints.find(kp => kp.name === 'left_ankle');

    if (shoulder && hip && ankle) {
      // Check if hips are too high or too low
      const expectedHipY = (shoulder.y + ankle.y) / 2;
      const hipDeviation = Math.abs(hip.y - expectedHipY);
      
      if (hipDeviation > 30) {
        const hipPosition = hip.y > expectedHipY ? 'sagging' : 'too high';
        
        issues.push({
          type: 'poor_plank_alignment',
          severity: 'moderate',
          description: `Hips are ${hipPosition}. Maintain a straight line from head to heels.`,
          suggestions: ['Engage your core', 'Adjust hip position', 'Focus on total body tension']
        });
      }
    }

    return issues;
  }

  /**
   * Clean up resources
   */
  dispose() {
    if (this.detector) {
      this.detector.dispose();
      this.detector = null;
    }
    this.isInitialized = false;
  }
}

export default new PoseDetectionService();
