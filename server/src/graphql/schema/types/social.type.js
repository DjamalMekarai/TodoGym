const { gql } = require('apollo-server-express');

const socialTypes = gql`
  type Post {
    id: ID!
    userId: ID!
    user: User!
    content: String!
    images: [String!]
    videos: [String!]
    type: String!
    workoutId: ID
    workout: Workout
    recipeId: ID
    recipe: Recipe
    likes: Int!
    comments: Int!
    shares: Int!
    visibility: String!
    hashtags: [String!]
    mentions: [User!]
    isEdited: Boolean!
    editedAt: String
    isPinned: Boolean!
    hasLiked: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type Comment {
    id: ID!
    postId: ID!
    post: Post
    userId: ID!
    user: User!
    content: String!
    parentCommentId: ID
    replies: [Comment!]
    replyCount: Int!
    likes: Int!
    hasLiked: Boolean!
    isEdited: Boolean!
    editedAt: String
    createdAt: String!
    updatedAt: String!
  }

  type Like {
    id: ID!
    userId: ID!
    user: User!
    targetId: ID!
    targetType: String!
    createdAt: String!
  }

  type Follow {
    id: ID!
    followerId: ID!
    follower: User!
    followingId: ID!
    following: User!
    status: String!
    createdAt: String!
  }

  type UserProfile {
    id: ID!
    username: String!
    email: String!
    profile: Profile!
    stats: UserStats!
    social: SocialStats!
    isFollowing: Boolean!
    isFollower: Boolean!
    isFriend: Boolean!
  }

  type Profile {
    firstName: String
    lastName: String
    avatar: String
    bio: String
    dateOfBirth: String
    gender: String
  }

  type UserStats {
    height: Float
    weight: Float
    targetWeight: Float
    bodyFat: Float
  }

  type SocialStats {
    followers: Int!
    following: Int!
    friends: Int!
    totalPosts: Int!
    totalLikes: Int!
  }

  type Feed {
    posts: [Post!]!
    hasMore: Boolean!
    cursor: String
  }

  input CreatePostInput {
    content: String!
    images: [String!]
    videos: [String!]
    type: String!
    workoutId: ID
    recipeId: ID
    hashtags: [String!]
    mentions: [ID!]
    visibility: String
  }

  input UpdatePostInput {
    content: String
    visibility: String
  }

  input CreateCommentInput {
    postId: ID!
    content: String!
    parentCommentId: ID
  }

  extend type Query {
    post(id: ID!): Post
    myFeed(limit: Int, cursor: String): Feed!
    userPosts(userId: ID!, limit: Int): [Post!]!
    userProfile(userId: ID!): UserProfile
    myFollowers(limit: Int): [UserProfile!]!
    myFollowing(limit: Int): [UserProfile!]!
    searchUsers(query: String!, limit: Int): [UserProfile!]!
    postComments(postId: ID!, limit: Int): [Comment!]!
  }

  extend type Mutation {
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): DeleteResponse!
    likePost(postId: ID!): Post!
    unlikePost(postId: ID!): Post!
    
    createComment(input: CreateCommentInput!): Comment!
    deleteComment(id: ID!): DeleteResponse!
    likeComment(commentId: ID!): Comment!
    
    followUser(userId: ID!): Follow!
    unfollowUser(userId: ID!): DeleteResponse!
  }

  extend type Subscription {
    postCreated(userId: ID): Post!
    commentAdded(postId: ID!): Comment!
    likeReceived: Post!
  }
`;

module.exports = socialTypes;
