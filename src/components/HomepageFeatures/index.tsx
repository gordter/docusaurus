import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type Status = 'done' | 'in progress' | 'planned';
type Icon = React.ComponentType<React.ComponentProps<'svg'>>;

// Coloured logos: load as <img>, so Docusaurus doesn't inline and optimise them
const imgIcon = (src: string): Icon =>
  function ImgIcon({className}) {
    return <img src={useBaseUrl(src)} alt="" aria-hidden="true" className={className} />;
  };

const Icons = {
  welcome: require('@site/static/img/features/welcome.svg').default,
  motivation: require('@site/static/img/features/motivation.svg').default,
  py: require('@site/static/img/features/py.svg').default,
  cloud: require('@site/static/img/features/cloud.svg').default,
  devsecops: require('@site/static/img/features/devsecops.svg').default,
  linux: require('@site/static/img/features/linux.svg').default,
  pentest: require('@site/static/img/features/pentest.svg').default,
  juice: require('@site/static/img/features/juice.svg').default,
  xss: require('@site/static/img/features/xss.svg').default,
  password: require('@site/static/img/features/password.svg').default,
  portfolio: require('@site/static/img/features/portfolio.svg').default,
  law: require('@site/static/img/features/law.svg').default,
  // Img Icons
  tux: imgIcon('/img/docs/tux.svg'),
  git: imgIcon('/img/docs/git.svg'),
  docker: imgIcon('/img/docs/docker.svg'),
  devops: imgIcon('/img/docs/devops.svg'),
  server: imgIcon('/img/docs/server.svg'),
  python: imgIcon('/img/docs/python.svg'),
  docusaurus: imgIcon('/img/docs/docusaurus.svg'),
} satisfies Record<string, Icon>;

type CourseModule = {
  num: number;
  title: string;
  duration: string;
  Svg: Icon;
  status: Status;
  optional?: boolean;
};

const getCourseSchedule = (): CourseModule[] => [
  {num: 1, title: translate({id: 'course.m01.title', message: 'Welcome'}), duration: translate({id: 'course.duration.1day', message: '1 day'}), Svg: Icons.welcome, status: 'done'},
  {num: 2, title: translate({id: 'course.m02.title', message: 'Practical Motivation'}), duration: translate({id: 'course.duration.5days', message: '5 days'}), Svg: Icons.motivation, status: 'in progress'},
  {num: 3, title: translate({id: 'course.m03.title', message: 'Python Fundamentals'}), duration: translate({id: 'course.duration.2weeks', message: '2 weeks'}), Svg: Icons.py, status: 'planned'},
  {num: 4, title: translate({id: 'course.m04.title', message: 'Cloud'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.cloud, status: 'planned'},
  {num: 5, title: translate({id: 'course.m05.title', message: 'DevSecOps'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.devsecops, status: 'planned'},
  {num: 6, title: translate({id: 'course.m06.title', message: 'Linux'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.linux, status: 'planned'},
  {num: 7, title: translate({id: 'course.m07.title', message: 'Python for Penetration Testers'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.pentest, status: 'planned'},
  {num: 8, title: translate({id: 'course.m08.title', message: 'OWASP Juice Shop'}), duration: translate({id: 'course.duration.3.5weeks', message: '3.5 weeks'}), Svg: Icons.juice, status: 'planned'},
  {num: 9, title: translate({id: 'course.m09.title', message: 'Cross-Site Scripting'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.xss, status: 'planned'},
  {num: 10, title: translate({id: 'course.m10.title', message: 'Password Cracking'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.password, status: 'planned'},
  {num: 11, title: translate({id: 'course.m11.title', message: 'Portfolio'}), duration: translate({id: 'course.duration.1week', message: '1 week'}), Svg: Icons.portfolio, status: 'planned'},
  {num: 12, title: translate({id: 'course.m12.title', message: 'Media Law'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.law, status: 'planned', optional: true},
];

type FeatureItem = {
  label: string;
  title: string;
  Svg: Icon;
  status: Status;
  to?: string;
  description: string;
};

const getFeatureList = (): FeatureItem[] => [
  {
    label: 'notes/linux',
    title: translate({id: 'notes.linux.title', message: 'Linux & Server Administration'}),
    Svg: Icons.tux,
    status: 'in progress',
    to: '/docs/knowledge-base/linux/overview',
    description: translate({id: 'notes.linux.description', message: 'The command line, users and permissions, services and logs: the foundation every hardened system is built on.'}),
  },
  {
    label: 'notes/git',
    title: translate({id: 'notes.git.title', message: 'Git & Version Control'}),
    Svg: Icons.git,
    status: 'in progress',
    to: '/docs/category/git',
    description: translate({id: 'notes.git.description', message: 'Cloning, branching and the commit lifecycle, as the base for collaboration, code review and traceable changes.'}),
  },
  {
    label: 'notes/containers',
    title: translate({id: 'notes.containers.title', message: 'Containers & Docker'}),
    Svg: Icons.docker,
    status: 'in progress',
    to: '/docs/knowledge-base/Container/overview',
    description: translate({id: 'notes.containers.description', message: 'Building images, running containers and understanding how they are isolated, before learning how to lock them down.'}),
  },
  {
    label: 'notes/devops',
    title: translate({id: 'notes.devops.title', message: 'DevOps & CI/CD'}),
    Svg: Icons.devops,
    status: 'in progress',
    to: '/docs/knowledge-base/DevOps/overview',
    description: translate({id: 'notes.devops.description', message: 'DevOps culture and automated pipelines with GitHub Actions, the place where security checks will run later.'}),
  },
    {
    label: 'notes/python',
    title: translate({id: 'notes.python.title', message: 'Python'}),
    Svg: Icons.python,
    status: 'planned',
    to: '',
    description: translate({id: 'notes.python.description', message: '...'}),
  },
  {
    label: 'project/docusaurus-blog',
    title: translate({id: 'notes.docusaurus.title', message: 'Project: Docusaurus Blog'}),
    Svg: Icons.docusaurus,
    status: 'done',
    to: '/docs/projects/docusaurus-blog',
    description: translate({id: 'notes.docusaurus.description', message: '...'}),
  },
  {
    label: 'project/v-server',
    title: translate({id: 'notes.vserver.title', message: 'Project: V-Server Setup'}),
    Svg: Icons.server,
    status: 'in progress',
    to: '/docs/projects/vserver-setup',
    description: translate({id: 'notes.vserver.description', message: 'My first cloud server from the Developer Akademie course: access, configuration and a first hardening pass.'}),
  },
];

/* ------------------------------------------------------------------ */

const statusClass: Record<Status, string> = {
  done: styles.statusDone,
  'in progress': styles.statusProgress,
  planned: styles.statusPlanned,
};

const cardStatusClass: Record<Status, string | undefined> = {
  done: undefined,
  'in progress': styles.activeCard,
  planned: styles.cardPlanned,
};

function statusLabel(status: Status): string {
  switch (status) {
    case 'done':
      return translate({id: 'status.done', message: 'done'});
    case 'in progress':
      return translate({id: 'status.inProgress', message: 'in progress'});
    default:
      return translate({id: 'status.planned', message: 'planned'});
  }
}

function StatusBadge({status}: {status: Status}) {
  return <span className={clsx(styles.status, statusClass[status])}>{statusLabel(status)}</span>;
}

function ScheduleCard({num, title, duration, Svg, status, optional}: CourseModule) {
  return (
    <div className={clsx('col col--3', styles.col, styles.scheduleCol)}>
      <div
        className={clsx(
          styles.featureCard,
          styles.scheduleCard,
          optional && styles.optionalCard,
          cardStatusClass[status],
        )}>
        <div className={styles.cardHead}>
          <Svg className={clsx(styles.featureSvg, styles.featureSvgSmall)} aria-hidden="true" />
          <StatusBadge status={status} />
        </div>
        <span className={styles.module}>
          module_{String(num).padStart(2, '0')}
          {optional && (
            <span className={styles.optionalTag}>
              {' · '}
              <Translate id="course.optional">optional</Translate>
            </span>
          )}
        </span>
        <Heading as="h3">{title}</Heading>
        <span className={styles.duration}>⏱ {duration}</span>
      </div>
    </div>
  );
}

function Feature({label, title, Svg, status, to, description}: FeatureItem) {
  const body = (
    <>
      <div className={styles.cardHead}>
        <Svg className={styles.featureSvg} aria-hidden="true" />
        <StatusBadge status={status} />
      </div>
      <span className={styles.module}>{label}</span>
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
      {to && (
        <span className={styles.more}>
          <Translate id="notes.readMore">read notes</Translate> →
        </span>
      )}
    </>
  );

  return (
    <div className={clsx('col col--4', styles.col)}>
      {to ? (
        <Link to={to} className={clsx(styles.featureCard, styles.featureLink)}>
          {body}
        </Link>
      ) : (
        <div className={styles.featureCard}>{body}</div>
      )}
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  const schedule = getCourseSchedule();
  const required = schedule.filter((m) => !m.optional);
  const done = required.filter((m) => m.status === 'done').length;
  const percent = Math.round((done / required.length) * 100);

  return (
    <section className={styles.features}>
      <div className="container">
        {/* ---- Notes & projects ---- */}
        <div className={styles.sectionHead}>
          {/*<span className={styles.eyebrow}>// training log · notes &amp; projects</span>*/}
          <Heading as="h2">
            <Translate id="notes.heading">What I Have Documented</Translate>
          </Heading>
          <p>
            <Translate id="notes.subheading">
              Knowledge base entries and hands-on projects from the course.
            </Translate>
          </p>
        </div>
        <div className="row">
          {getFeatureList().map((props) => (
            <Feature key={props.label} {...props} />
          ))}
        </div>

        {/* ---- Course schedule ---- */}
        <div className={clsx(styles.sectionHead, styles.sectionHeadSecond)}>
          {/*<span className={styles.eyebrow}>// roadmap</span>*/}
          <Heading as="h2">
            <Translate id="course.heading">Roadmap</Translate>
          </Heading>
          <p>
            <Translate id="course.subheading">
              What is done, what I am working on, and what comes next.
            </Translate>
          </p>
        </div>

        <div className={styles.progress}>
          <div className={styles.progressLabel}>
            <span>
              <Translate id="course.progress">progress</Translate>
            </span>
            <span>
              <Translate
                id="course.progressValue"
                values={{done, total: required.length, percent}}>
                {'{done}/{total} modules · {percent}%'}
              </Translate>
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div className={styles.progressBar} style={{width: `${percent}%`}} />
          </div>
        </div>

        <div className="row">
          {schedule.map((m) => (
            <ScheduleCard key={m.num} {...m} />
          ))}
        </div>
        <p className={styles.footnote}>
          <Translate id="course.optionalNote">Module 12 is optional, and so is its exam.</Translate>
        </p>
      </div>
    </section>
  );
}
