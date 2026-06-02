// import-data.js (run this once from your studio folder)
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'jc502ubk',
  dataset: 'production',
  token: 'skAwrrBzmiYu47xdfTxpr9NWBCB03K0iBsOxT2tm0qjFFTthl0eqmG52mGqFuGFOcpxGtkJ3YSv4cBEXEhpkeiXSc61QOkjvJDSLF9FIRCPw0c8ywC1T10BXAGqVP9iw3v9yxCxQSxgshazd0ed00I4dv78lVuMchDZ5ur6dmvuJPmvN242S', // from sanity.io/manage → API → Tokens
  useCdn: false,
  apiVersion: '2024-01-01',  // ← add this line

})

// ─── PROFILE ────────────────────────────────────────────────────────────────

const profile = {
  _type: 'profile',
  name: 'Swikar Basnet',
  role: 'Computer Engineering Student enthusiastic about AI, Machine Learning and Data Analytics',
  email: 'swikarbasnet30@gmail.com',
  github: 'https://github.com/Swikar-2468',
  linkedin: 'https://www.linkedin.com/in/swikar-basnet/',
  bio: "I'm a passionate computer engineering student with a strong foundation in machine learning, AI and data analysis. I am interested on solving complex problems using data-driven approaches that create real-world impact.",
  education: 'Bachelors in Computer Engineering with AI specialization | Expected 2026',
  location: 'Kathmandu, Nepal',
}

// ─── SKILLS ─────────────────────────────────────────────────────────────────

const skills = {
  _type: 'skills',
  aiml: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Neural Networks'],
  data: ['Data Analysis', 'Statistical Modeling', 'Data Visualization'],
  programming: ['Python', 'SQL', 'JavaScript', 'C++', 'C'],
  tools: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'Power BI'],
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────

const projects = [
  {
    _type: 'project',
    name: 'Nepali Text Based Hate Content Classification',
    shortDescription:
      'NLP-based system for detecting and classifying hate and offensive content in Nepali social media text.',
    featured: true,
    problem:
      'Online platforms in Nepal face increasing challenges in moderating hate speech and offensive language due to the lack of automated tools for Nepali text. Manual moderation is slow, inconsistent, and difficult to scale.',
    dataset:
      '10,000+ Nepali text samples collected from social media platforms. The dataset was labeled into multiple classes: hate speech, offensive (sexist, racist, or other offensive), and non-offensive.',
    approach:
      'Developed a multi-stage NLP pipeline including Nepali text normalization, tokenization, stopword removal, and feature representation. Implemented multiple baseline models including Logistic Regression, SVM, Random Forest, and Naive Bayes. Additionally fine-tuned XLM-RoBERTa to better capture contextual semantics in Nepali language.',
    models: [
      'XLM-RoBERTa (fine-tuned)',
      'GRU',
      'Random Forest',
      'SVM',
      'Logistic Regression',
      'Naive Bayes',
    ],
    tools: ['Python', 'TensorFlow', 'Hugging Face Transformers', 'NLTK', 'Pandas', 'NumPy'],
    results:
      'The system successfully classified hate and offensive content in Nepali text with strong predictive performance, demonstrating the feasibility of automated moderation tools for Nepali-language platforms.',
    metrics: {
      accuracy: '92%',
      f1Score: '0.90',
      recall: '0.88',
    },
    github: 'https://github.com/Swikar-2468/major-project',
  },
  {
    _type: 'project',
    name: 'Movie Recommendation System',
    shortDescription:
      'Personalized movie recommendation system using collaborative filtering techniques.',
    featured: true,
    problem:
      'With thousands of movies available on streaming platforms, users often struggle to discover movies similar to the ones they enjoy. A recommendation system helps users find relevant content quickly.',
    dataset:
      'IMDb 5000+ Movies dataset combined with a movie credits dataset containing cast and crew information. The datasets were merged to enrich movie metadata for better similarity analysis.',
    approach:
      'Built a content-based recommendation system by combining movie metadata such as genres, keywords, cast, and crew into a unified feature representation. Applied text preprocessing and vectorization techniques to transform movie features into numerical vectors, and used cosine similarity to compute similarity scores between movies.',
    models: ['Content-Based Filtering', 'Cosine Similarity'],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter Notebook'],
    results:
      'The system successfully recommends movies similar to a selected title based on feature similarity. The recommendation engine was deployed using Streamlit, allowing users to interactively search for movies and receive real-time recommendations.',
    github: 'https://github.com/Swikar-2468/Movie-Recommender-System',
  },
  {
    _type: 'project',
    name: 'Upper Body Posture Correction for Fitness',
    shortDescription:
      'Computer vision based system that detects and corrects upper body posture during exercises.',
    featured: true,
    problem:
      'Incorrect posture during workouts can lead to injuries and ineffective training. Many beginners lack proper guidance when exercising without a trainer.',
    dataset:
      'Real-time webcam video input processed using pose estimation models to detect body keypoints and analyze posture.',
    approach:
      'Used computer vision techniques to detect human body landmarks and analyze upper body posture. Implemented pose estimation to track shoulders, elbows, and spine alignment during exercises. The system provides real-time feedback to help users correct their posture.',
    models: ['Pose Estimation', 'MediaPipe Pose', 'Computer Vision Keypoint Detection'],
    tools: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    results:
      'The system was able to detect incorrect upper body posture in real time and provide visual feedback to guide users toward correct form during workouts.',
    metrics: {
      accuracy: '90%',  // detectionAccuracy mapped to accuracy
      f1Score: '',
      recall: '',
    },
  },
]

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

const certifications = [
  {
    _type: 'certification',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Forage',
    year: '2025',
    credentialUrl:
      'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_6926ae0f4afd99a1b958ae4b_1765035897183_completion_certificate.pdf',
  },
  {
    _type: 'certification',
    title: 'Natural Language Processing (NLP) in Python',
    issuer: 'DataCamp',
    year: '2025',
    credentialUrl:
      'https://www.datacamp.com/completed/statement-of-accomplishment/course/53393799610c1742ae78051c939fd7e0ae4bc15d',
  },
  {
    _type: 'certification',
    title: 'Data Science with Python',
    issuer: 'Khwopa College of Engineering',
    year: '2024',
  },
  {
    _type: 'certification',
    title: 'Introduction to Statistics in Python',
    issuer: 'DataCamp',
    year: '2025',
    credentialUrl:
      'https://www.datacamp.com/completed/statement-of-accomplishment/course/9c5c8152d84cc559483ef165c792a5c6d5b6a246',
  },
  {
    _type: 'certification',
    title: 'Hugging Face AI Agents Course',
    issuer: 'Hugging Face',
    year: '2025',
    credentialUrl:
      'https://cdn-uploads.huggingface.co/production/uploads/noauth/Z4qmohQVIpQvD6i3wnMQU.webp',
  },
]

// ─── IMPORT RUNNER ───────────────────────────────────────────────────────────

async function importAll() {
  console.log('Starting import...\n')

  // Profile (single document)
  const createdProfile = await client.create(profile)
  console.log(`✅ Profile created: ${createdProfile.name}`)

  // Skills (single document)
  const createdSkills = await client.create(skills)
  console.log(`✅ Skills created`)

  // Projects
  for (const project of projects) {
    const created = await client.create(project)
    console.log(`✅ Project created: ${created.name}`)
  }

  // Certifications
  for (const cert of certifications) {
    const created = await client.create(cert)
    console.log(`✅ Certification created: ${created.title}`)
  }

  console.log('\n🎉 All data imported successfully!')
  console.log('Open http://localhost:3333 to verify in Sanity Studio.')
}

importAll().catch((err) => {
  console.error('❌ Import failed:', err.message)
  process.exit(1)
})