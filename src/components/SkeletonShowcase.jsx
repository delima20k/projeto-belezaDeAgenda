import React from 'react';

class SkeletonShowcase extends React.Component {
  render() {
    return (
      <div className="glam-card mt-8 grid gap-3 rounded-lg p-5">
        <div className="h-4 w-28 animate-pulse rounded-full bg-glam-blush/70" />
        <div className="h-20 animate-pulse rounded-lg bg-white/70" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-16 animate-pulse rounded-lg bg-white/60" />
          <div className="h-16 animate-pulse rounded-lg bg-white/60" />
          <div className="h-16 animate-pulse rounded-lg bg-white/60" />
        </div>
      </div>
    );
  }
}

export default SkeletonShowcase;
