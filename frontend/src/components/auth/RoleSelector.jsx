import { Box, Card, CardContent, Typography, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import PersonIcon from '@mui/icons-material/Person';

const RoleSelector = ({ value, onChange }) => {
  return (
    <RadioGroup
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}
    >
      <FormControlLabel
        value="job_seeker"
        control={<Radio />}
        label={
          <Card
            sx={{
              minWidth: 200,
              border: value === 'job_seeker' ? 2 : 1,
              borderColor: value === 'job_seeker' ? 'primary.main' : 'grey.300',
              cursor: 'pointer',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <PersonIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                <Typography variant="h6">Job Seeker</Typography>
                <Typography variant="body2" color="text.secondary">
                  Analyze your CV and find opportunities
                </Typography>
              </Box>
            </CardContent>
          </Card>
        }
        sx={{ margin: 0 }}
      />
      <FormControlLabel
        value="employer"
        control={<Radio />}
        label={
          <Card
            sx={{
              minWidth: 200,
              border: value === 'employer' ? 2 : 1,
              borderColor: value === 'employer' ? 'primary.main' : 'grey.300',
              cursor: 'pointer',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <WorkIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                <Typography variant="h6">Employer</Typography>
                <Typography variant="body2" color="text.secondary">
                  Post jobs and find talent
                </Typography>
              </Box>
            </CardContent>
          </Card>
        }
        sx={{ margin: 0 }}
      />
    </RadioGroup>
  );
};

export default RoleSelector;

