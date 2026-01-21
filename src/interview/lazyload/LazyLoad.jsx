import React, { lazy, Suspense } from 'react'

const Lazy1 = lazy(() => import('./Test1'));
const Lazy2 = lazy(() => import('./Test2'));
const Lazy3 = lazy(() => import('./Test3'));

const LazyLoad = () => {
    return (
        <div>
            <div>
                <h1>Lazyload Main Page</h1>
            </div>
            <Suspense fallback={<div>Loading...</div>}>
                <Lazy1 />
                <Lazy2 />
                <Lazy3 />
            </Suspense>
        </div>
    )
}

export default LazyLoad