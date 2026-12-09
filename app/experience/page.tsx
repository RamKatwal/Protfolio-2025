import Experience from "@/app/components/common/Experience";
import ScrollReveal from "@/app/components/common/ScrollReveal";
import { Container } from "@/components/site/Container";

export default function ExperiencePage() {
    return (
        <Container>
            <ScrollReveal delay={0}>
                <Experience />
            </ScrollReveal>
        </Container>
    );
}
