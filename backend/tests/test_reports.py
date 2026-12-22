import pytest

from app.models.schemas import (
    FullRepoAnalysis,
    RepoMetadata,
    TechnologyAnalysis,
    DependencyGraph,
    SetupGuide,
)
from app.services.report_service import generate_role_report


@pytest.fixture
def sample_analysis():
    return FullRepoAnalysis(
        metadata=RepoMetadata(
            owner="example",
            name="demo",
            full_name="example/demo",
            default_branch="main",
            html_url="https://github.com/example/demo",
            description="A sample project",
            has_readme=True,
        ),
        files=[],
        technology=TechnologyAnalysis(
            primary_language="Python",
            languages=[],
            technologies=[],
            category_counts={},
            total_files=10,
            total_directories=2,
            total_bytes=2048,
        ),
        parsed_code=[],
        dependency_graph=DependencyGraph(
            nodes=[],
            edges=[],
        ),
        setup_guide=SetupGuide(
            prerequisites=["Python 3.10+"],
            install_steps=[],
            run_steps=[],
        ),
        viva_questions=[],
    )


@pytest.mark.parametrize(
    ("role", "expected_title"),
    [
        ("student", "Student Report"),
        ("developer", "Developer Report"),
        ("recruiter", "Recruiter Report"),
    ],
)
def test_generate_role_reports(sample_analysis, role, expected_title):
    report = generate_role_report(sample_analysis, role)

    assert expected_title in report
    assert "example/demo" in report
    assert "Python" in report
    assert "Repository Metrics" in report


def test_invalid_report_role(sample_analysis):
    with pytest.raises(ValueError):
        generate_role_report(sample_analysis, "admin")