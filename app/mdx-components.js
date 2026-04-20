"use client"

export function useMDXComponents(components) {
  return (
      <main className="main">
        <div>
            <div className="SectionContainer">
                <div className="TextContent">
                    <div className="post-theme-dark">
                      {...components,}
                    </div>
                </div>
            </div>
        </div>
    </main>
  )
}