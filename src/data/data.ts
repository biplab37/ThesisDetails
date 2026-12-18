import { JuliaPackage } from "@/lib/data_interface";
import { Publication } from "@/lib/data_interface";

export const juliaPackages: JuliaPackage[] = [
    {
        name: "PhaseGN",
        description: "Code related to the Gross Neveu model in (2+1) dimensions.",
        installCmd: 'using Pkg; Pkg.add(url="https://github.com/biplab37/PhaseGN")',
        repoUrl: "https://github.com/biplab37/PhaseGN",
        docsUrl: "https://biplab37.github.io/PhaseGN/"
    },
    {
        name: "NJLModels.jl",
        description: "Code related to the NJL models.",
        installCmd: 'using Pkg; Pkg.add(url="https://github.com/biplab37/NJLModels.jl")',
        repoUrl: "https://github.com/biplab37/NJLModels.jl",
        docsUrl: "https://biplab37.github.io/NJLModels.jl/dev"
    },
        {
        name: "UsefulFunctions.jl",
        description: "Collection of useful functions needed for the other packages",
        installCmd: 'using Pkg; Pkg.add(url="https://github.com/biplab37/UsefulFunctions.jl")',
        repoUrl: "https://github.com/biplab37/UsefulFunctions.jl",
    },
        {
        name: "KineticEquations.jl",
        description: "Solving Kinetic equation for electron hole plasma in Graphene",
        installCmd: 'using Pkg; Pkg.add(url="https://github.com/biplab37/KineticEquations.jl")',
        repoUrl: "https://github.com/biplab37/KineticEquations.jl",
    },
     {
        name: "VirialUEG.jl",
        description: "Extracting Virial coefficient of uniform electron gas",
        installCmd: 'using Pkg; Pkg.add(url="https://github.com/biplab37/VirialUEG.jl")',
        repoUrl: "https://github.com/biplab37/VirialUEG.jl",
    },
];

export const publications: Publication[] = [
    {
        title: "Generalized Beth–Uhlenbeck Approach to the (2+ 1)-Dimensional Gross–Neveu Model",
        authors: "B. Mahato and D. Blaschke",
        venue: "Journal",
        year: "2026",
        doiOrArxiv: "Particles(2026) 9(2)",
        url: "https://doi.org/10.3390/particles9020056",
    },
    {
        title: "Beth-Uhlenbeck equation for the thermodynamics of fluctuations in a generalized (2+1)D Gross-Neveu model",
        authors: "B. Mahato, D. Blaschke and D. Ebert",
        venue: "Journal",
        year: "2025",
        doiOrArxiv: "Phys. Rev. D 112, 036013",
        url: "https://doi.org/10.1103/s5jq-tgz6",
    },
        {
        title: "Virial coefficients of the uniform electron gas from path-integral Monte Carlo simulations",
        authors: " G. Röpke, T. Dornheim, J. Vorberger, D. Blaschke, and B. Mahato",
        venue: "Journal",
        year: "2024",
        doiOrArxiv: "Phys. Rev. E 109 (2), 025202, 2024",
        url: "https://doi.org/10.1103/PhysRevE.109.025202",
    },
        {
        title: "Approximate Solutions of a Kinetic Theory for Graphene",
        authors: "D. Blaschke et. al.",
        venue: "Journal",
        year: "2022",
        doiOrArxiv: "Optics and Its Applications",
        url: "https://doi.org/10.1007/978-3-031-11287-4_15",
    },
];